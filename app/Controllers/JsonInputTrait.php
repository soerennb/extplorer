<?php

namespace App\Controllers;

/** Rejects JSON fields of the wrong type before they reach typed services. */
trait JsonInputTrait
{
    /**
     * Null stays allowed: every endpoint reports its own missing fields.
     *
     * @param list<string> $scalars fields holding a string or number
     * @param list<string> $lists fields holding a list of strings
     * @return \CodeIgniter\HTTP\ResponseInterface|null the error response, or null for valid input
     */
    protected function invalidJsonInput(mixed $json, array $scalars, array $lists = [])
    {
        if ($json !== null && !is_object($json)) return $this->fail('A JSON object is required', 422);

        foreach ($scalars as $field) {
            $value = $json->{$field} ?? null;
            if ($value !== null && !is_string($value) && !is_int($value) && !is_float($value)) {
                return $this->fail('Invalid value for: ' . $field, 422);
            }
        }
        foreach ($lists as $field) {
            $value = $json->{$field} ?? null;
            if ($value === null) continue;
            if (!is_array($value) || array_filter($value, 'is_string') !== $value) {
                return $this->fail('Invalid value for: ' . $field, 422);
            }
        }
        return null;
    }
}
