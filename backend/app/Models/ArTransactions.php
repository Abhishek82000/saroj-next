<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ArTransactions extends Model
{
    use HasFactory;
    protected $primaryKey= 'trans_id';

    public function items(){
        return $this->hasMany('App\Models\ArTransactionDetails','td_trans_id');
    }

    /**
     * `$order->cart_offer_amount` — rupees the cart milestone ("Cart Side Bar
     * Offer") took off a retail order. It isn't stored on its own, so it is
     * what's left: items + shipping − coupon − amount charged.
     */
    public function getCartOfferAmountAttribute(): float
    {
        if ((int) $this->trans_is_wholesale === 1 || $this->items->isEmpty()) {
            return 0.0;
        }
        $off = $this->items->sum(fn ($i) => (float) $i->td_item_total)
            + (float) $this->trans_shipping_amount
            - (float) $this->trans_coupon_dis_amt
            - (float) $this->trans_amt;

        return $off >= 0.5 ? round($off, 2) : 0.0; // under 50 paise is rounding
    }

    /** `$order->offer_used` — which offers an order used, in words, for the admin. */
    public function getOfferUsedAttribute(): string
    {
        $used = [];
        if ($this->cart_offer_amount > 0) {
            $used[] = 'Cart Side Bar Offer';
        }
        if ($this->trans_coupon_code) {
            $promo = ArPromos::find($this->trans_coupon_id);
            $kind = !$promo ? 'Coupon' : ((int) $promo->promo_type === 1 ? 'Weekly coupon' : 'General coupon');
            $used[] = $kind . ' ' . $this->trans_coupon_code;
        }

        return $used ? implode(' + ', $used) : 'No offer';
    }

    /**
     * Gateway payloads carry text like "₹100 off" in offer descriptions. The
     * column may not be utf8mb4, and one such character used to make MySQL
     * reject the whole "mark paid" write. Stored as plain-ASCII JSON instead
     * (₹ becomes ₹), which any charset accepts and json_decode reads back.
     */
    public static function asciiJson($value): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }
        if (!is_string($value)) {
            $value = json_encode($value, JSON_PARTIAL_OUTPUT_ON_ERROR | JSON_INVALID_UTF8_SUBSTITUTE);
        }
        $decoded = json_decode($value, true);
        if (json_last_error() === JSON_ERROR_NONE) {
            return json_encode($decoded, JSON_PARTIAL_OUTPUT_ON_ERROR | JSON_INVALID_UTF8_SUBSTITUTE);
        }
        // Not JSON: keep it, minus anything outside ASCII.
        return preg_replace('/[^\x09\x0A\x0D\x20-\x7E]/', '?', $value);
    }

    /** Every `$order->trans_cashfree_response = …` goes through asciiJson(). */
    public function setTransCashfreeResponseAttribute($value): void
    {
        $this->attributes['trans_cashfree_response'] = self::asciiJson($value);
    }
}