import { useState } from 'react';

export const ShareButton = ({ customText = "" }) => {
    const [isSharing, setIsSharing] = useState(false);

    const handleShare = async () => {
        try {
            setIsSharing(true);

            if (navigator.share) {
                await navigator.share({
                    title: 'Smoke Ends Here — Environmental Impact',
                    text: customText || 'Explore the 15-year degradation journey of a cigarette filter.',
                    url: window.location.href
                });
            } else {
                // Fallback: copy to clipboard
                await navigator.clipboard.writeText(window.location.href);
                alert("Link copied to clipboard!");
            }
        } catch (err) {
            if (err.name !== 'AbortError') {
                console.error('Error sharing:', err);
            }
        } finally {
            setIsSharing(false);
        }
    };

    return (
        <button
            onClick={handleShare}
            disabled={isSharing}
            className="bg-transparent border border-gray-600 text-gray-300 px-8 py-4 font-bold hover:bg-gray-800 hover:text-white transition-colors rounded-sm text-sm tracking-wide disabled:opacity-50 no-print"
            aria-label="Share impact report"
        >
            {isSharing ? "SHARING..." : "SHARE IMPACT"}
        </button>
    );
};
