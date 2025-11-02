class ConsoleLoader {
    constructor() {
        this.consoleOutput = document.getElementById('consoleOutput');
        this.progressBar = document.getElementById('progressBar');
        this.loadingText = document.getElementById('loadingText');
        this.progress = 0;
        this.messages = [
            {text: 'user@danil-verbitskiy:~$ starting system initialization...', type: 'command', delay: 300},
            {text: 'Loading kernel modules...', type: 'info', delay: 200},
            {text: 'Mounting filesystems...', type: 'info', delay: 300},
            {text: 'Starting network services...', type: 'info', delay: 150},
            {text: 'Initializing display manager...', type: 'info', delay: 150},
            {text: 'Loading user profile...', type: 'info', delay: 250},
            {text: 'Compiling assets...', type: 'info', delay: 150},
            {text: 'Optimizing performance...', type: 'info', delay: 150},
            {text: 'Verifying security protocols...', type: 'info', delay: 500},
            {text: 'System ready! Redirecting to main page...', type: 'success', delay: 1100}
        ];
    }

    addConsoleLine(text, type = 'info') {
        const line = document.createElement('div');
        line.className = `console-line console-${type}`;

        switch(type) {
            case 'command':
                line.innerHTML = `<span class="console-path">user@danil-verbitskiy:~$</span> <span class="console-command">${text}</span>`;
                break;
            case 'success':
                line.innerHTML = `<span class="console-success">✓ ${text}</span>`;
                break;
            case 'error':
                line.innerHTML = `<span class="console-error">✗ ${text}</span>`;
                break;
            case 'warning':
                line.innerHTML = `<span class="console-warning">⚠ ${text}</span>`;
                break;
            default:
                line.innerHTML = text;
        }

        this.consoleOutput.appendChild(line);
        this.consoleOutput.scrollTop = this.consoleOutput.scrollHeight;
    }

    updateProgress(percentage) {
        this.progress = percentage;
        this.progressBar.style.width = `${percentage}%`;
        this.loadingText.textContent = `Загрузка: ${percentage}%`;
    }

    simulateLoading() {
        let totalDelay = 0;

        this.messages.forEach((message, index) => {
            setTimeout(() => {
                this.addConsoleLine(message.text, message.type);

                const progress = Math.min(100, Math.floor((index + 1) * (100 / this.messages.length)));
                this.updateProgress(progress);


                if (index === this.messages.length - 1) {
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1000);
                }
            }, totalDelay);

            totalDelay += message.delay;
        });
    }

    start() {
        this.addConsoleLine('System boot initialized...', 'info');
        setTimeout(() => {
            this.simulateLoading();
        }, 1000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loader = new ConsoleLoader();
    loader.start();
});
