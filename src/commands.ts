import { spawn } from "child_process";

// Store index path
let indexPath: string | null = null;

// Set index path.
export function setIndex(path: string){
    indexPath = path;
    return Promise.resolve("success");
}

// Handle "index" command
export function runIndex() {
    if (!indexPath) {
        return Promise.reject(new Error("Index path not set. Please call seroost_set_index first."));
    }
    return Promise.resolve("success");
}

// Handle "search_code" command
export function runSearch(query: string, mode = "code") {
    if (!indexPath) {
        return Promise.reject(new Error("Index path not set. Please call seroost_set_index first."));
    }

    // Mock search result
    const mockResult = {
        query: query,
        results: [
            {
                rank: 1,
                path: `${indexPath}/example.ts`,
                score: 0.95,
                line_matches: [
                    {
                        line: 10,
                        content: `// Found matching code for: ${query}`
                    }
                ]
            }
        ]
    };

    return Promise.resolve(JSON.stringify(mockResult));
}