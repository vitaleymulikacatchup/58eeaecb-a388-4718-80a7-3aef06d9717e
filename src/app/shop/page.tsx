"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import ProductCatalog from "@/components/ecommerce/productCatalog/ProductCatalog";
import { useProductCatalog } from "@/hooks/useProductCatalog";
import { useState } from "react";

export default function ShopPage() {
    const {
        products,
        isLoading,
        search,
        setSearch,
        filters,
    } = useProductCatalog({ basePath: "/shop" });

    const [cartOpen, setCartOpen] = useState(false);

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
                        <p className="text-foreground">Loading products...</p>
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
                <div id="productCatalog" data-section="productCatalog">
                    <ProductCatalog
                        layout="page"
                        products={products}
                        searchValue={search}
                        onSearchChange={setSearch}
                        searchPlaceholder="Search products..."
                        filters={filters}
                        emptyMessage="No products found"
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