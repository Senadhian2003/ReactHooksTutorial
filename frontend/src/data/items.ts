export const items = Array(20_000_099).fill(0).map((_, index) => {
    return {
        id : index ,
        isSelected : index==20_000_098
    }
});