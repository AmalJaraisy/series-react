# SeriesHub

SeriesHub is a React application that displays a catalog of series, seasons, and episodes.

## Running the project

```bash
npm install
npm run dev
```

## Questions

### 1. Why did the votes increase in the console while the screen stayed the same?

The votes increased in the console because changing a regular local variable does not tell React to update the screen. `useState` keeps the value between renders, and `setVotes` tells React to render the component again with the updated value.

### 2. Which key did you choose and why?

I used the series `id` as the key because each series has a unique ID. Using the array index could associate a card with the wrong series after filtering or sorting the list.

### 3. Why do we sort a copy of the array?

The `.sort()` method changes the original array. Using `[...matchingSeries]` creates a separate copy, so sorting does not change the original catalog order and turning sorting off restores the initial order.