<?php

if (! function_exists('currency_meta')) {
    function currency_meta(?string $code = null): array
    {
        $code = strtoupper($code ?: session('currency', 'USD'));

        $currencies = [
            'USD' => ['name' => 'USD', 'country' => 'United States', 'symbol' => '$', 'rate' => 1],
            'JPY' => ['name' => 'Yen', 'country' => 'Japan', 'symbol' => '¥', 'rate' => 155],
            'CHF' => ['name' => 'Franc', 'country' => 'France', 'symbol' => '₣', 'rate' => 0.90],
            'EUR' => ['name' => 'EURO', 'country' => 'Germany', 'symbol' => '€', 'rate' => 0.92],
            'INR' => ['name' => 'INR', 'country' => 'India', 'symbol' => '₹', 'rate' => 83],
            'KRW' => ['name' => 'WON', 'country' => 'South Korea', 'symbol' => '₩', 'rate' => 1370],
        ];

        return $currencies[$code] ?? $currencies['USD'];
    }
}

if (! function_exists('currency_price')) {
    function currency_price($price): string
    {
        $number = (float) preg_replace('/[^0-9.]/', '', (string) $price);
        $currency = currency_meta();
        $converted = $number * $currency['rate'];

        if (session('currency', 'USD') === 'JPY' || session('currency', 'USD') === 'KRW') {
            return $currency['symbol'] . number_format($converted, 0);
        }

        return $currency['symbol'] . number_format($converted, 2);
    }
}
