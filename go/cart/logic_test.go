package main

import "testing"

var testPrices = map[int]int{1: 100000, 2: 50000}

func TestDiscountRounding(t *testing.T) {
	d := CalculateDiscount(999, 10)
	if d.Saved != 100 || d.Final != 899 {
		t.Fatal(d)
	}
	if CalculateDiscount(1000, 150).Final != 0 {
		t.Fatal("percent must cap at 100")
	}
}

func TestPromoMinTotal(t *testing.T) {
	items := []Item{{1, 1}}
	if CalcTotals(items, testPrices, "VAULT15").PromoActive {
		t.Fatal("VAULT15 needs 150000")
	}
	tt := CalcTotals([]Item{{1, 1}, {2, 1}}, testPrices, "VAULT15")
	if !tt.PromoActive || tt.Total != 127500 {
		t.Fatal(tt)
	}
}

func TestAddAndSetQty(t *testing.T) {
	items := Add(Add([]Item{}, 1), 1)
	if items[0].Qty != 2 {
		t.Fatal(items)
	}
	if len(SetQty(items, 1, 0)) != 0 {
		t.Fatal("qty 0 removes")
	}
}
