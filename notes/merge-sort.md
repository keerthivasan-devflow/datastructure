
mergesort([5, 2, 4, 1])
        |
        |--- mergesort([5, 2])
        |       |
        |       |--- mergesort([5]) → [5]
        |       |
        |       |--- mergesort([2]) → [2]
        |       |
        |       |--- merge([5], [2]) → [2, 5]
        |
        |--- mergesort([4, 1])
        |       |
        |       |--- mergesort([4]) → [4]
        |       |
        |       |--- mergesort([1]) → [1]
        |       |
        |       |--- merge([4], [1]) → [1, 4]
        |
        |--- merge([2, 5], [1, 4])
                    |
                    → [1, 2, 4, 5]