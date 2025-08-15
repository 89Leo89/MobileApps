export class Heap implements Iterable<number>{

    arr: number[]

    constructor() {
        this.arr = [];
    }

    [Symbol.iterator]() {
        let pointer = 0;
        let arr = this.arr;

        return {
            next(): IteratorResult<number> {
                if (pointer < arr.length) {
                    return {
                        done: false,
                        value: arr[pointer++]
                    }
                }
                else {
                    return {
                        done: true,
                        value: null
                    }
                }
            }
        }
    }

    isEmpty(): boolean {
        return this.arr.length === 0;
    }
    top(): number | undefined {
        if (this.isEmpty()) return undefined;
        else return this.arr[0];
    }
    add(value: number): number {
        this.arr.push(value);
        this.bubbleUp(this.arr.length - 1);
        return value;
    }
    bubbleUp(i: number) {
        if (i > 0) {
            let arr = this.arr;
            const p = this.getParent(i);
            if (arr[i] > arr[p]) {
                [[arr[p], arr[i]] = [arr[i], arr[p]]];
                this.bubbleUp(p);
            }
        }
    }
    sinkDown(i: number, len: number) {
        let arr = this.arr;
        const left = 2 * i + 1;
        const right = left + 1;
        let g = i;
        if (left < len && arr[left] > arr[g]) {
            g = left
        }
        if (right < len && arr[right] > arr[g]) {
            g = right;
        }
        if (g !== i) {
            [[arr[g], arr[i]] = [arr[i], arr[g]]]
            this.sinkDown(g, len);
        }
    }
    popTop(): number | undefined {
        if (this.isEmpty()) return;
        const len = this.arr.length - 1;
        const top = this.top();
        this.arr[0] = this.arr[len]
        this.arr.length--;
        this.sinkDown(0, len);
        return top;
    }

    static buildHeap(arr: Heap, array : number []) {
        for (let a of array) {
            arr.add(a);
        }
        return arr;
    }

    getParent(index: number): number {
        return Math.floor((index - 1) / 2);
    }
    getLeftChild(index: number): number {
        return 2 * index + 1;
    }
    getRightChild(index: number): number {
        return 2 * index + 2;
    }
}

function main() {
    let h = new Heap();
    h.add(5);
    h.add(23);
    h.add(8);
    h.add(18);
    h.add(2);
    h.add(43);
    console.log(h);
    console.log("Removed: ", h.popTop());
    console.log("Added: ", h.add(88));
    console.log("Top of heap: ", h.top());
    let arr = new Heap()
    console.log(Heap.buildHeap(arr, [1,4,7,23,7,98,43,66,72,13]));

    for (let a of arr){
        console.log(a);
    }
}

main();