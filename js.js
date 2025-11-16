import 'dotenv/config';
const openai=new OpenAI(
    {apiKey:process.env.AI_API_KEY,
        
    }
);

document.addEventListener('DOMContentLoaded', () => {
    const itemInput = document.getElementById('foodInput');
    const addItemBtn = document.getElementById('caloriesinput');
    const itemList = document.getElementById('itemList');

    addItemBtn.addEventListener('click', () => {
        const newItemText = itemInput.value.trim(); // Get input value and remove whitespace

        if (newItemText !== '') { // Only add if input is not empty
            const newListItem = document.createElement('li');
            newListItem.textContent = newItemText;
            itemList.appendChild(newListItem);
            itemInput.value = ''; // Clear the input field
        }
    });
});
function showLeaderboard() {
  let top = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  leaderboard.innerHTML = "";
  top.forEach(function ([name, points], i) {
    let item = document.createElement("li");
    item.textContent = (i + 1) + ". " + name + " - " + points + " stories";
    leaderboard.appendChild(item);
  });
}
