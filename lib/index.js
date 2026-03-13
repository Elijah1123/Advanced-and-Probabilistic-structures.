// Hash Table (Hash Map) - A hash table is a data structure that maps keys to values using a hash function to determine 
//                         where each key-value pair is stored internally.

const phoneBook = new Map();
phoneBook.set("John", "555-0101");
phoneBook.set("Jane", "555-0202");

console.log(phoneBook.get("John"));

console.log(phoneBook.has("Alex"))


// Graphs (Adjacency List) - A graph is a data structure consisting of nodes and edges, 
//                           where nodes represent entities and edges represent relationships. 
//                          An adjacency list represents each node with a list of its connected nodes, 
//                          allowing efficient storage and traversal of relationships.



const socialGraph = {
    "Alice": ["Bob", "Charlie"],
     "Bob": ["Alice"],
     "Charlie": ["Alice"]
}

// Who does Alice follow?
console.log(socialGraph["Alice"])


// Priority Queue - An abstract data structure where elements are served according to priority (highest or lowest first)
// Heap - A concrete data structure (usually a binary tree) that efficiently implements a priority queue. 
//        A max-heap always keeps the largest element at the top, and a min-heap keeps the smallest at the top.

/// Heaps (Priority Queue)

const priorityQueue = [100, 50, 80, 30, 10];

// Extracting the maximum value:
const nextPatient = priorityQueue.shift()
console.log(nextPatient)

// Trie (Prefix Tree) - A tree-based data structure where each node represents a character of a string. 
// Paths from root to nodes marked as isEnd represent complete words, 
// enabling efficient insertion and search of strings.

const searchTrie ={
    'c':{
        'a':{
            't': {isEnd: true},
            'n': {isEnd: true}
        }

    }
};

// Does the word "cat" exists in our trie?
console.log(searchTrie['c']['a']['t'].isEnd);

// Does the word "can" exists in our trie?
console.log(searchTrie['c']['a']['n'].isEnd);


// Circular Buffer (Ring Buffer) - A circular buffer is a fixed-size data structure that:
//                                Stores a limited number of elements in an array.
//                              When the end is reached, it wraps around to the beginning.
//                             New elements overwrite the oldest elements if the buffer is full.

// It’s commonly used in:

// 1. Streaming data

// 2. Audio/video buffers

//  3. Task scheduling

let buffer = [null, null, null];
let pointer = 0;

function add(val) {
  buffer[pointer] = val;
  pointer = (pointer + 1) % buffer.length; // Wraps back to 0
}

add("A"); add("B"); add("C"); add("D"); 

console.log(buffer);
// Output: ["D", "B", "C"] (Notice "A" was overwritten by "D")