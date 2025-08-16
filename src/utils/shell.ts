import React from 'react';
import * as bin from './bin';

export const shell = async (
  command: string,
  setHistory: (value: string) => void,
  clearHistory: () => void,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
  setPath: (value: string) => void,
  path: string,
  language: string,
  setLanguage: (value: string) => void,
  openTextViewer?: (content: string, title: string) => void
) => {
  const args = command.split(' ');
  args[0] = args[0].toLowerCase();

  if (args[0] === 'clear') {
    clearHistory();
  } else if (command === '') {
    setHistory('');
  } else if (Object.keys(bin).indexOf(args[0]) === -1) {
    setHistory(
      `shell: command not found: ${args[0]}. Try 'help' to get started.`,
    );
  } else {
    if (args[0] === 'zh') {
      setLanguage('zh');
    }
    else if (args[0] === 'en') {
      setLanguage('en');
    }

    let output = '';
    if (args[0] === 'cd')
      output = await bin[args[0]](args.slice(1), language, setPath, path);
    else if(args[0] === 'ls' || args[0] === 'vi' || args[0] === 'vim' || args[0] === 'pwd')
      output = await bin[args[0]](args.slice(1), language, path);
    else if(args[0] === 'cat') {
      // 特殊处理cat命令，打开文本查看器
      if (openTextViewer) {
        const result = await bin[args[0]](args.slice(1), language, path);
        // 如果返回的是页面内容，则打开文本查看器
        if (result && typeof result === 'string' && result.length > 0) {
          // 构建完整路径以获取页面标题
          let fullPath: string;
          if (args[1].startsWith('/')) {
            fullPath = args[1];
          } else {
            const currentPath = path || '/';
            fullPath = currentPath === '/' ? `/${args[1]}` : `${currentPath}/${args[1]}`;
          }
          
          // 从页面内容管理模块获取标题
          const { getPageContent } = await import('./pageContent');
          const pageContent = getPageContent(fullPath);
          const title = pageContent ? pageContent.title : args[1] || '文件内容';
          
          openTextViewer(result, title);
          output = ''; // 不显示在历史记录中
        } else {
          output = result;
        }
      } else {
        output = await bin[args[0]](args.slice(1), language, path);
      }
    }
    else 
      output = await bin[args[0]](args.slice(1), language);
    setHistory(output);
  }

  setCommand('');
};
