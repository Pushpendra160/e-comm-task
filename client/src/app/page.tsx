"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { products } from "@/data";


export default function HomePage() {
  const { cart, addToCart } = useCart();

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      addToCart(product);
    }
  };

  // const checkout = async () => {
  //   try {
  //     const data = await checkoutApi(cart);
  //     if (data.url) {
  //       clearCart();
  //       window.location.href = data.url;
  //     }
  //   } catch (err) {
  //     alert("Checkout failed. Please try again.");
  //   }
  // };

  return (
    <main className="container mx-auto py-10 px-4 bg-gray-100 ">
      <h1 className="text-3xl font-bold mb-8 text-center">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
        {products.map((p) => {
          const inCart = cart.some((item) => item.product.id === p.id);
          return (
            <Card key={p.id} className="flex flex-col hover:scale-105 hover:shadow-md duration-300">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">{p.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-2 flex-1">
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded mb-2" />
                <p className="text-gray-600 text-sm text-center">{p.description}</p>
                <p className="font-bold text-lg mt-2 mb-4">${(p.price / 100).toFixed(2)}</p>
                <Button
                  onClick={() => handleAddToCart(p.id)}
                  className="w-full"
                  disabled={inCart}
                >
                  {inCart ? "Added to Cart" : "Add to Cart"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
      {/* <div className="max-w-xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Cart ({cart.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-gray-200">
              {cart.map((item, i) => (
                <li key={i} className="py-2 flex justify-between items-center">
                  <span>{item.product.name}</span>
                  <span className="font-semibold">${(item.product.price / 100).toFixed(2)} x {item.quantity}</span>
                </li>
              ))}
            </ul>
            {cart.length > 0 && (
              <Button className="w-full mt-4" onClick={checkout}>
                Checkout
              </Button>
            )}
          </CardContent>
        </Card>
      </div> */}
    </main>
  );
}

