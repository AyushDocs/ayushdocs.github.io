import { useEffect } from "react";

type Props = {
    sectionIds: string[];
    onSectionChange: (id: string) => void;
};

const ScrollObserver: React.FC<Props> = ({ sectionIds, onSectionChange }) => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible) {
                    const id = visible.target.getAttribute("id");
                    if (id) onSectionChange(id);
                }
            },
            {
                threshold: 0.5,
            }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => {
            sectionIds.forEach((id) => {
                const el = document.getElementById(id);
                if (el) observer.unobserve(el);
            });
        };
    }, [sectionIds, onSectionChange]);

    return null;
};

export default ScrollObserver;
