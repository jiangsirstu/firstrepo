// 從 localStorage 加載添加的單字
let addedWords = JSON.parse(localStorage.getItem('addedWords')) || [];

document.getElementById('wordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newWord = {
        word: document.getElementById('word').value,
        translation: document.getElementById('translation').value,
        partOfSpeech: document.getElementById('partOfSpeech').value,
        example: document.getElementById('example').value,
        rootAnalysis: document.getElementById('rootAnalysis').value
    };
    
    addedWords.push(newWord);
    localStorage.setItem('addedWords', JSON.stringify(addedWords));
    
    // 清空表單
    document.getElementById('wordForm').reset();
    
    alert('單字已新增！');
});