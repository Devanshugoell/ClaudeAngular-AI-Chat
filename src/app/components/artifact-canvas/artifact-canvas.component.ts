import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-artifact-canvas',
  templateUrl: './artifact-canvas.component.html',
  standalone: false,
})
export class ArtifactCanvasComponent implements OnInit {
  @Input() language = 'text';
  @Input() code = '';

  copyLabel = 'Copy';

  private readonly extensionMap: Record<string, string> = {
    javascript: 'js', typescript: 'ts', python: 'py', html: 'html',
    css: 'css', json: 'json', java: 'java', csharp: 'cs', cpp: 'cpp',
    ruby: 'rb', go: 'go', rust: 'rs', shell: 'sh', bash: 'sh',
  };

  ngOnInit(): void {}

  get title(): string {
    return this.language ? `${this.language} code` : 'Code';
  }

  get isHtml(): boolean {
    return this.language.toLowerCase() === 'html';
  }

  copyCode(): void {
    navigator.clipboard.writeText(this.code).then(() => {
      this.copyLabel = 'Copied!';
      setTimeout(() => (this.copyLabel = 'Copy'), 2000);
    });
  }

  downloadCode(): void {
    const ext = this.extensionMap[this.language.toLowerCase()] ?? 'txt';
    const blob = new Blob([this.code], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `claude-code.${ext}`;
    a.click();
    a.remove();
  }

  viewHtml(): void {
    const blob = new Blob([this.code], { type: 'text/html' });
    window.open(URL.createObjectURL(blob), '_blank');
  }
}
