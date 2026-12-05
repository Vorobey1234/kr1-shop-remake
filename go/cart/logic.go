// Package main — корзина и калькулятор заказа на Go.
// Логика расчёта (этот файл) не зависит от браузера и покрыта тестами.
package main

import "math"

// PromoRule — промокод: процент скидки и минимальная сумма заказа.
type PromoRule struct {
	Percent  int `json:"percent"`
	MinTotal int `json:"minTotal"`
}

// PromoCodes — доступные промокоды.
var PromoCodes = map[string]PromoRule{
	"RELIC10": {Percent: 10, MinTotal: 0},
	"ELDEN5":  {Percent: 5, MinTotal: 0},
	"VAULT15": {Percent: 15, MinTotal: 150000},
}

// Item — позиция корзины.
type Item struct {
	ProductID int `json:"productId"`
	Qty       int `json:"qty"`
}

// Discount — результат расчёта скидки.
type Discount struct {
	Percent int `json:"percent"`
	Saved   int `json:"saved"`
	Final   int `json:"final"`
}

// CalculateDiscount: процент ограничен 0..100, скидка округляется до рубля.
func CalculateDiscount(price, percent float64) Discount {
	base := math.Max(price, 0)
	p := math.Min(math.Max(percent, 0), 100)
	saved := int(math.Round(base * p / 100))
	return Discount{Percent: int(p), Saved: saved, Final: int(base) - saved}
}

// Totals — итог корзины.
type Totals struct {
	Entries     []Item     `json:"entries"`
	Subtotal    int        `json:"subtotal"`
	Saved       int        `json:"saved"`
	Total       int        `json:"total"`
	Promo       string     `json:"promo"`
	Rule        *PromoRule `json:"rule"`
	PromoActive bool       `json:"promoActive"`
}

// Normalize убирает неизвестные товары и ставит количество не меньше 1.
func Normalize(items []Item, prices map[int]int) []Item {
	out := []Item{}
	for _, it := range items {
		if _, ok := prices[it.ProductID]; !ok {
			continue
		}
		if it.Qty < 1 {
			it.Qty = 1
		}
		out = append(out, it)
	}
	return out
}

// Add добавляет товар или увеличивает количество на 1.
func Add(items []Item, id int) []Item {
	for i := range items {
		if items[i].ProductID == id {
			items[i].Qty++
			return items
		}
	}
	return append(items, Item{ProductID: id, Qty: 1})
}

// SetQty меняет количество; 0 и меньше — удалить позицию.
func SetQty(items []Item, id, qty int) []Item {
	out := []Item{}
	for _, it := range items {
		if it.ProductID == id {
			it.Qty = qty
		}
		if it.Qty > 0 {
			out = append(out, it)
		}
	}
	return out
}

// CalcTotals считает сумму, скидку по промокоду и итог.
func CalcTotals(items []Item, prices map[int]int, promo string) Totals {
	entries := Normalize(items, prices)
	subtotal := 0
	for _, it := range entries {
		subtotal += prices[it.ProductID] * it.Qty
	}
	t := Totals{Entries: entries, Subtotal: subtotal, Total: subtotal, Promo: promo}
	if rule, ok := PromoCodes[promo]; ok {
		r := rule
		t.Rule = &r
		if subtotal > 0 && subtotal >= rule.MinTotal {
			d := CalculateDiscount(float64(subtotal), float64(rule.Percent))
			t.PromoActive, t.Saved, t.Total = true, d.Saved, d.Final
		}
	}
	return t
}
