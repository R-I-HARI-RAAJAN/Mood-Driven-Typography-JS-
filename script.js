// A simple map of keywords to their corresponding emotion style
const keywordEmotionMap = {
    "happy": "happy",
    "joy": "happy",
    "sad": "sad",
    "worried": "worried",
    "storm": "worried"
    // You can add more moods (e.g., "angry", "calm", "excited") here
};

const textContainer = document.getElementById('mood-text');
const originalText = textContainer.textContent.trim();

// Function to process the text and wrap emotional words
function processText(text) {
    // Split text by space and also capture common punctuation
    const words = text.split(/(\s+|[.,!?])/g); 

    const processedHTML = words.map(part => {
        // Skip empty strings or whitespace
        if (!part.trim()) return part;

        // Strip punctuation and convert to lowercase for the keyword check
        const cleanWord = part.replace(/[.,!?]/g, '').toLowerCase();

        // Check if the clean word is in our emotion map
        if (keywordEmotionMap[cleanWord]) {
            const emotion = keywordEmotionMap[cleanWord];
            
            // Wrap the original word (with its punctuation) in a span
            return `<span data-emotion="${emotion}">${part}</span>`;
        }
        
        // Return non-emotional parts as is
        return part;
    }).join('');

    return processedHTML;
}

// Update the container with the new, styled HTML
textContainer.innerHTML = processText(originalText);