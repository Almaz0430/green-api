document.getElementById('getSettingsBtn').addEventListener('click', async () => {
    const idInstance = document.getElementById('idInstance').value;
    const apiTokenInstance = document.getElementById('apiTokenInstance').value;

    if (!idInstance || !apiTokenInstance) {
        alert('Please enter idInstance and ApiTokenInstance');
        return;
    }

    try {
        const response = await fetch(`https://api.green-api.com/waInstance${idInstance}/getSettings/${apiTokenInstance}`);
        const data = await response.json();
        document.getElementById('response').value = JSON.stringify(data, null, 4);
    } catch (error) {
        document.getElementById('response').value = error.toString();
    }
});

document.getElementById('getStateInstanceBtn').addEventListener('click', async () => {
    const idInstance = document.getElementById('idInstance').value;
    const apiTokenInstance = document.getElementById('apiTokenInstance').value;

    if (!idInstance || !apiTokenInstance) {
        alert('Please enter idInstance and ApiTokenInstance');
        return;
    }

    try {
        const response = await fetch(`https://api.green-api.com/waInstance${idInstance}/getStateInstance/${apiTokenInstance}`);
        const data = await response.json();
        document.getElementById('response').value = JSON.stringify(data, null, 4);
    } catch (error) {
        document.getElementById('response').value = error.toString();
    }
});

document.getElementById('sendMessageBtn').addEventListener('click', async () => {
    const idInstance = document.getElementById('idInstance').value;
    const apiTokenInstance = document.getElementById('apiTokenInstance').value;
    const chatId = document.getElementById('chatIdMessage').value;
    const message = document.getElementById('message').value;

    if (!idInstance || !apiTokenInstance || !chatId || !message) {
        alert('Please fill all fields');
        return;
    }

    try {
        const response = await fetch(`https://api.green-api.com/waInstance${idInstance}/sendMessage/${apiTokenInstance}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chatId: chatId,
                message: message
            })
        });
        const data = await response.json();
        document.getElementById('response').value = JSON.stringify(data, null, 4);
    } catch (error) {
        document.getElementById('response').value = error.toString();
    }
});

document.getElementById('sendFileByUrlBtn').addEventListener('click', async () => {
    const idInstance = document.getElementById('idInstance').value;
    const apiTokenInstance = document.getElementById('apiTokenInstance').value;
    const chatId = document.getElementById('chatIdFile').value;
    const urlFile = document.getElementById('urlFile').value;
    const fileName = document.getElementById('fileName').value;

    if (!idInstance || !apiTokenInstance || !chatId || !urlFile || !fileName) {
        alert('Please fill all fields');
        return;
    }

    try {
        const response = await fetch(`https://api.green-api.com/waInstance${idInstance}/sendFileByUrl/${apiTokenInstance}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chatId: chatId,
                urlFile: urlFile,
                fileName: fileName
            })
        });
        const data = await response.json();
        document.getElementById('response').value = JSON.stringify(data, null, 4);
    } catch (error) {
        document.getElementById('response').value = error.toString();
    }
});
