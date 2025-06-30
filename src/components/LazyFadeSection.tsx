import React, { Suspense, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

type LazyFadeSectionProps = {
    id: string;
    loader: () => Promise<{ default: React.ComponentType<any> }>;
    fallback?: React.ReactNode;
};

export function LazyFadeSection({
    id,
    loader,
    fallback = <div>Loading...</div>,
}: LazyFadeSectionProps) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.4,
    });

    const [LoadedComponent, setLoadedComponent] =
        useState<React.LazyExoticComponent<React.ComponentType> | null>(null);

    // Lazy-load when in view
    useEffect(() => {
        if (inView && !LoadedComponent) {
            const Comp = React.lazy(loader);
            setLoadedComponent(() => Comp);
        }
    }, [inView]);

    // Scroll into view manually once component is loaded
    useEffect(() => {
        if (!LoadedComponent) return;

        const hash = window.location.hash;
        if (hash === `#${id}`) {
            // delay to ensure DOM is ready
            setTimeout(() => {
                const el = document.getElementById(id);
                if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                }
            }, 100);
        }
    }, [LoadedComponent]);

    // Optional: update URL hash on scroll
    useEffect(() => {
        if (inView && window.location.hash !== `#${id}`) {
            history.replaceState(null, "", `#${id}`);
        }
    }, [inView]);

    return (
        <section
            ref={ref}
            id={id}
            className="min-h-screen flex items-center justify-center"
        >
            {LoadedComponent && (
                <Suspense fallback={fallback}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="w-full"
                    >
                        <LoadedComponent />
                    </motion.div>
                </Suspense>
            )}
        </section>
    );
}
