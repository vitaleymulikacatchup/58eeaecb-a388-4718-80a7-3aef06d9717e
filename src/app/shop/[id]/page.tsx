"use client";

import { use, useCallback } from "react";
import { useRouter } from "next/navigation";
import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import ProductDetailCard from "@/components/ecommerce/productDetail/ProductDetailCard";
import ProductCart from "@/components/ecommerce/cart/ProductCart";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useCart } from "@/hooks/useCart";
import { useCheckout } from "@/hooks/useCheckout";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
    const { id } = use(params);
    const router = useRouter();

    const {
        product,
        isLoading,
        images,
        meta,
        variants,
        quantityVariant,
        selectedQuantity,
        createCartItem,
    } = useProductDetail(id);

    const {
        items: cartItems,
        isOpen: cartOpen,
        setIsOpen: setCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        total: cartTotal,
        getCheckoutItems,
    } = useCart();

    const { buyNow, checkout, isLoading: isCheckoutLoading } = useCheckout();

    const handleAddToCart = useCallback(() => {
        const item = createCartItem();
        if (item) {
            addItem(item);
        }
    }, [createCartItem, addItem]);

    const handleBuyNow = useCallback(() => {
        if (product) {
            buyNow(product, selectedQuantity);
        }
    }, [product, selectedQuantity, buyNow]);

    const handleCheckout = useCallback(async () => {
        if (cartItems.length === 0) return;

        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set("success", "true");

        await checkout(getCheckoutItems(), { successUrl: currentUrl.toString() });
    }, [cartItems, checkout, getCheckoutItems]);

    if (isLoading) {
        return (
            <ThemeProvider
                defaultButtonVariant="text-shift"
                defaultTextAnimation="reveal-blur"
                borderRadius="sharp"
                contentWidth="compact"
                sizing="medium"
                background="floatingGradient"
                cardStyle="outline"
                primaryButtonStyle="gradient"
                secondaryButtonStyle="radial-glow"
                headingFontWeight="normal"
            >
                <ReactLenis root>
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleCentered
                            brandName="ChildFree"
                            navItems={[
                                { name: "Home", id: "/" },
                                { name: "Shop", id: "products" },
                                { name: "About", id: "about" },
                                { name: "Why Us", id: "features" },
                                { name: "Reviews", id: "testimonials" },
                                { name: "Contact", id: "contact" }
                            ]}
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <p className="text-foreground">Loading product...</p>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterBaseCard
                            logoText="ChildFree"
                            columns={[
                                {
                                    title: "Shop",                                    items: [
                                        { label: "All Toys", href: "https://shop.childfree.com" },
                                        { label: "New Arrivals", href: "https://shop.childfree.com/new" },
                                        { label: "Best Sellers", href: "https://shop.childfree.com/bestsellers" },
                                        { label: "Sale", href: "https://shop.childfree.com/sale" }
                                    ]
                                },
                                {
                                    title: "Company",                                    items: [
                                        { label: "About Us", href: "#about" },
                                        { label: "Our Story", href: "#about" },
                                        { label: "Careers", href: "https://careers.childfree.com" },
                                        { label: "Blog", href: "https://blog.childfree.com" }
                                    ]
                                },
                                {
                                    title: "Support",                                    items: [
                                        { label: "Contact Us", href: "https://support.childfree.com" },
                                        { label: "Shipping Info", href: "https://support.childfree.com/shipping" },
                                        { label: "Returns", href: "https://support.childfree.com/returns" },
                                        { label: "FAQ", href: "https://support.childfree.com/faq" }
                                    ]
                                },
                                {
                                    title: "Legal",                                    items: [
                                        { label: "Privacy Policy", href: "https://childfree.com/privacy" },
                                        { label: "Terms of Service", href: "https://childfree.com/terms" },
                                        { label: "Safety Standards", href: "https://childfree.com/safety" }
                                    ]
                                }
                            ]}
                            copyrightText="© 2025 ChildFree Toys. Inspiring play, everywhere."
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    if (!product) {
        return (
            <ThemeProvider
                defaultButtonVariant="text-shift"
                defaultTextAnimation="reveal-blur"
                borderRadius="sharp"
                contentWidth="compact"
                sizing="medium"
                background="floatingGradient"
                cardStyle="outline"
                primaryButtonStyle="gradient"
                secondaryButtonStyle="radial-glow"
                headingFontWeight="normal"
            >
                <ReactLenis root>
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleCentered
                            brandName="ChildFree"
                            navItems={[
                                { name: "Home", id: "/" },
                                { name: "Shop", id: "products" },
                                { name: "About", id: "about" },
                                { name: "Why Us", id: "features" },
                                { name: "Reviews", id: "testimonials" },
                                { name: "Contact", id: "contact" }
                            ]}
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <div className="text-center">
                            <p className="text-foreground mb-4">Product not found</p>
                            <button
                                onClick={() => router.push("/shop")}
                                className="primary-button px-6 py-2 rounded-theme"
                            >
                                Back to Shop
                            </button>
                        </div>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterBaseCard
                            logoText="ChildFree"
                            columns={[
                                {
                                    title: "Shop",                                    items: [
                                        { label: "All Toys", href: "https://shop.childfree.com" },
                                        { label: "New Arrivals", href: "https://shop.childfree.com/new" },
                                        { label: "Best Sellers", href: "https://shop.childfree.com/bestsellers" },
                                        { label: "Sale", href: "https://shop.childfree.com/sale" }
                                    ]
                                },
                                {
                                    title: "Company",                                    items: [
                                        { label: "About Us", href: "#about" },
                                        { label: "Our Story", href: "#about" },
                                        { label: "Careers", href: "https://careers.childfree.com" },
                                        { label: "Blog", href: "https://blog.childfree.com" }
                                    ]
                                },
                                {
                                    title: "Support",                                    items: [
                                        { label: "Contact Us", href: "https://support.childfree.com" },
                                        { label: "Shipping Info", href: "https://support.childfree.com/shipping" },
                                        { label: "Returns", href: "https://support.childfree.com/returns" },
                                        { label: "FAQ", href: "https://support.childfree.com/faq" }
                                    ]
                                },
                                {
                                    title: "Legal",                                    items: [
                                        { label: "Privacy Policy", href: "https://childfree.com/privacy" },
                                        { label: "Terms of Service", href: "https://childfree.com/terms" },
                                        { label: "Safety Standards", href: "https://childfree.com/safety" }
                                    ]
                                }
                            ]}
                            copyrightText="© 2025 ChildFree Toys. Inspiring play, everywhere."
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider
            defaultButtonVariant="text-shift"
            defaultTextAnimation="reveal-blur"
            borderRadius="sharp"
            contentWidth="compact"
            sizing="medium"
            background="floatingGradient"
            cardStyle="outline"
            primaryButtonStyle="gradient"
            secondaryButtonStyle="radial-glow"
            headingFontWeight="normal"
        >
            <ReactLenis root>
                <div id="navbar" data-section="navbar">
                    <NavbarStyleCentered
                        brandName="ChildFree"
                        navItems={[
                            { name: "Home", id: "/" },
                            { name: "Shop", id: "products" },
                            { name: "About", id: "about" },
                            { name: "Why Us", id: "features" },
                            { name: "Reviews", id: "testimonials" },
                            { name: "Contact", id: "contact" }
                        ]}
                        button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                    />
                </div>
                <div id="productDetailCard" data-section="productDetailCard">
                    <ProductDetailCard
                        layout="page"
                        name={product.name}
                        price={product.price}
                        salePrice={meta.salePrice}
                        rating={product.rating || 0}
                        description={product.description}
                        images={images}
                        variants={variants.length > 0 ? variants : undefined}
                        quantity={quantityVariant}
                        ribbon={meta.ribbon}
                        inventoryStatus={meta.inventoryStatus}
                        inventoryQuantity={meta.inventoryQuantity}
                        sku={meta.sku}
                        buttons={[
                            { text: "Add To Cart", onClick: handleAddToCart },
                            { text: "Buy Now", onClick: handleBuyNow },
                        ]}
                    />
                </div>
                <div id="productCart" data-section="productCart">
                    <ProductCart
                        isOpen={cartOpen}
                        onClose={() => setCartOpen(false)}
                        items={cartItems}
                        onQuantityChange={updateQuantity}
                        onRemove={removeItem}
                        total={`$${cartTotal}`}
                        buttons={[
                            {
                                text: isCheckoutLoading ? "Processing..." : "Check Out",                                onClick: handleCheckout,
                            },
                        ]}
                    />
                </div>
                <div id="footer" data-section="footer">
                    <FooterBaseCard
                        logoText="ChildFree"
                        columns={[
                            {
                                title: "Shop",                                items: [
                                    { label: "All Toys", href: "https://shop.childfree.com" },
                                    { label: "New Arrivals", href: "https://shop.childfree.com/new" },
                                    { label: "Best Sellers", href: "https://shop.childfree.com/bestsellers" },
                                    { label: "Sale", href: "https://shop.childfree.com/sale" }
                                ]
                            },
                            {
                                title: "Company",                                items: [
                                    { label: "About Us", href: "#about" },
                                    { label: "Our Story", href: "#about" },
                                    { label: "Careers", href: "https://careers.childfree.com" },
                                    { label: "Blog", href: "https://blog.childfree.com" }
                                ]
                            },
                            {
                                title: "Support",                                items: [
                                    { label: "Contact Us", href: "https://support.childfree.com" },
                                    { label: "Shipping Info", href: "https://support.childfree.com/shipping" },
                                    { label: "Returns", href: "https://support.childfree.com/returns" },
                                    { label: "FAQ", href: "https://support.childfree.com/faq" }
                                ]
                            },
                            {
                                title: "Legal",                                items: [
                                    { label: "Privacy Policy", href: "https://childfree.com/privacy" },
                                    { label: "Terms of Service", href: "https://childfree.com/terms" },
                                    { label: "Safety Standards", href: "https://childfree.com/safety" }
                                ]
                            }
                        ]}
                        copyrightText="© 2025 ChildFree Toys. Inspiring play, everywhere."
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}