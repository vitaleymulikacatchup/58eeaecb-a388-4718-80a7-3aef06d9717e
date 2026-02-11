"use client";

import ReactLenis from "lenis/react";
import BlogCardOne from "@/components/sections/blog/BlogCardOne";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import { useBlogPosts } from "@/hooks/useBlogPosts";

export default function BlogPage() {
    const { posts, isLoading } = useBlogPosts();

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
                <div id="nav" data-section="nav">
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
                        button={{ text: "Shop Now", href: "products" }}
                    />
                </div>

                {isLoading ? (
                    <div className="w-content-width mx-auto py-20 text-center">
                        <p className="text-foreground">Loading posts...</p>
                    </div>
                ) : (
                    <div id="blog" data-section="blog">
                        <BlogCardOne
                            blogs={posts}
                            title="Latest Toy Reviews & Guides"
                            description="Discover the best toys and play ideas for every child with our expert reviews and comprehensive guides"
                            textboxLayout="default"
                            useInvertedBackground="noInvert"
                            carouselMode="buttons"
                            animationType="slide-up"
                            tag="Blog"
                        />
                    </div>
                )}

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