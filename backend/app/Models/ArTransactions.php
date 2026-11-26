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