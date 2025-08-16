import React, { useState, useRef, useEffect } from 'react';

interface TextViewerProps {
  content: string;
  title: string;
  onExit: () => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

export const TextViewer: React.FC<TextViewerProps> = ({ content, title, onExit, inputRef }) => {
  const [inputValue, setInputValue] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const command = inputValue.trim();
      
      if (command === ':q') {
        onExit();
      } else if (command) {
        setErrorMessage(`错误: 未知命令 "${command}"。输入 :q 退出。`);
        setInputValue('');
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  return (
    <div className="p-8 overflow-hidden h-full border-2 rounded border-light-yellow dark:border-dark-yellow">
      {/* 顶部标题栏 */}
      <div className="bg-gray-800 text-white px-4 py-2 border-b border-gray-600">
        <span className="font-bold">{title}</span>
        <span className="float-right">-- 按 :q 退出</span>
      </div>
      
      {/* 内容区域 */}
      <div className="p-4  overflow-y-auto">
        <pre className="whitespace-pre-wrap break-words">{content}</pre>
      </div>
      
      {/* 底部状态栏和输入框 */}
      <div className="absolute bottom-0 left-0 right-0 bg-gray-800  border-gray-600">
        {/* 错误信息显示 */}
        <div className="px-4 py-1 bg-red-900 text-red-200 text-xs">
        {errorMessage && (
          <div>
            {errorMessage}
          </div>
        )}
        </div>
        
        {/* 输入提示 */}
        <div className="px-4 py-2 text-white">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleInputSubmit}
            className="bg-transparent text-white outline-none ml-1 flex-1"
            placeholder="输入 :q 退出"
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </div>
    </div>
  );
};

export default TextViewer;
