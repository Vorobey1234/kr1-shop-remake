//go:build js && wasm

package main

import (
	"encoding/json"
	"syscall/js"
)

const cartKey, promoKey = "zm_cart", "zm_promo"

var prices = map[int]int{}

func storage() js.Value { return js.Global().Get("localStorage") }

func readCart() []Item {
	var items []Item
	v := storage().Call("getItem", cartKey)
	if v.IsNull() || json.Unmarshal([]byte(v.String()), &items) != nil {
		return []Item{}
	}
	return Normalize(items, prices)
}

func saveCart(items []Item) {
	b, _ := json.Marshal(items)
	storage().Call("setItem", cartKey, string(b))
}

func readPromo() string {
	v := storage().Call("getItem", promoKey)
	if v.IsNull() {
		return ""
	}
	return v.String()
}

func toJS(v any) js.Value {
	b, _ := json.Marshal(v)
	return js.Global().Get("JSON").Call("parse", string(b))
}

func main() {
	api := js.Global().Get("Object").New()
	// setPrices({id: price}) — цены товаров из каталога
	api.Set("setPrices", js.FuncOf(func(_ js.Value, a []js.Value) any {
		raw := js.Global().Get("JSON").Call("stringify", a[0]).String()
		m := map[int]int{}
		json.Unmarshal([]byte(raw), &m)
		prices = m
		return nil
	}))
	api.Set("totals", js.FuncOf(func(_ js.Value, _ []js.Value) any {
		return toJS(CalcTotals(readCart(), prices, readPromo()))
	}))
	api.Set("add", js.FuncOf(func(_ js.Value, a []js.Value) any {
		saveCart(Add(readCart(), a[0].Int()))
		return nil
	}))
	api.Set("setQty", js.FuncOf(func(_ js.Value, a []js.Value) any {
		saveCart(SetQty(readCart(), a[0].Int(), a[1].Int()))
		return nil
	}))
	api.Set("clear", js.FuncOf(func(_ js.Value, _ []js.Value) any {
		saveCart([]Item{})
		storage().Call("removeItem", promoKey)
		return nil
	}))
	api.Set("promoRule", js.FuncOf(func(_ js.Value, a []js.Value) any {
		if r, ok := PromoCodes[a[0].String()]; ok {
			return toJS(r)
		}
		return js.Null()
	}))
	api.Set("discount", js.FuncOf(func(_ js.Value, a []js.Value) any {
		return toJS(CalculateDiscount(a[0].Float(), a[1].Float()))
	}))
	js.Global().Set("goCart", api)
	js.Global().Call("dispatchEvent", js.Global().Get("Event").New("gocart-ready"))
	select {}
}
