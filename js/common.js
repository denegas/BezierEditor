// ai code to load header and svgs into every file that imports this script (the code shouldn't be this complicated but it's vanilla js...)

const HEADER_PATH = '/html/components/header.html';
// Function to load SVG into a div with data-svg attribute
function loadSvgIntoDiv(div) {
    const svgPath = div.getAttribute('data-svg');
    
    if (!svgPath) {
        console.warn('Div has no data-svg attribute:', div);
        return;
    }
    
    fetch(svgPath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load SVG: ${response.status}`);
            }
            return response.text();
        })
        .then(svgContent => {
            // Remove existing SVG if any
            const existingSvg = div.querySelector('svg');
            if (existingSvg) {
                existingSvg.remove();
            }
            
            // Insert new SVG
            div.innerHTML = svgContent;
            
            // Ensure the SVG is properly displayed
            const newSvg = div.querySelector('svg');
            if (newSvg) {
                // Optional: make SVG responsive/scale properly
                newSvg.style.width = '100%';
                newSvg.style.height = '100%';
            }
        })
        .catch(error => {
            console.error(`Error loading SVG from ${svgPath}:`, error);
        });
}

// Function to observe changes to data-svg attributes
function observeSvgChanges() {
    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-svg') {
                const div = mutation.target;
                if (div.hasAttribute('data-svg')) {
                    loadSvgIntoDiv(div);
                } else {
                    // Remove SVG if data-svg attribute was removed
                    const existingSvg = div.querySelector('svg');
                    if (existingSvg) {
                        existingSvg.remove();
                    }
                }
            }
        });
    });
    
    // Observe all divs with data-svg attribute
    const observeDivs = (root = document) => {
        root.querySelectorAll('div[data-svg]').forEach(div => {
            observer.observe(div, {
                attributes: true,
                attributeFilter: ['data-svg']
            });
        });
    };
    
    // Observe existing divs
    observeDivs();
    
    // Also observe for new divs added to the DOM
    const domObserver = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === 1) { // Element node
                    if (node.matches && node.matches('div[data-svg]')) {
                        observer.observe(node, {
                            attributes: true,
                            attributeFilter: ['data-svg']
                        });
                        loadSvgIntoDiv(node);
                    }
                    // Check children of added node
                    if (node.querySelectorAll) {
                        node.querySelectorAll('div[data-svg]').forEach(div => {
                            observer.observe(div, {
                                attributes: true,
                                attributeFilter: ['data-svg']
                            });
                            loadSvgIntoDiv(div);
                        });
                    }
                }
            });
        });
    });
    
    domObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
    
    return observer;
}

// Function to load all SVGs currently in the DOM
function loadAllSvgs() {
    document.querySelectorAll('div[data-svg]').forEach(div => {
        loadSvgIntoDiv(div);
    });
}

// Function to load header into placeholder
function loadHeader() {
    return new Promise((resolve, reject) => {
        const headerPlaceholder = document.getElementById('header-placeholder');
        
        if (!headerPlaceholder) {
            console.warn('Header placeholder not found');
            resolve();
            return;
        }
        
        fetch(HEADER_PATH)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load header: ${response.status}`);
                }
                return response.text();
            })
            .then(html => {
                headerPlaceholder.innerHTML = html;
                
                // Load any SVGs that were added with the header
                loadAllSvgs();
                
                resolve();
            })
            .catch(error => {
                console.error('Error loading header:', error);
                reject(error);
            });
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    // First load the header
    try {
        await loadHeader();
    } catch (error) {
        console.error('Failed to load header:', error);
    }
    
    // Load all SVGs (including those from header)
    loadAllSvgs();
    
    // Start observing for data-svg changes
    observeSvgChanges();
});

// Alternative: If you need to reinitialize after dynamic content changes
// Call this function to re-scan for new SVG divs
window.reinitializeSvgs = function() {
    loadAllSvgs();
    observeSvgChanges();
};

// code that i'm actually writing myself
export async function getExternalDocument(url) { 
    const response = await fetch(url);
    const htmlText = await response.text();
    const parser = new DOMParser();

    return parser.parseFromString(htmlText, 'text/html');
}