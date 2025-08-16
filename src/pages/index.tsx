import Head from 'next/head';
import React from 'react';
import config from '../../config.json';
import { Input } from '../components/input';
import { useHistory, useConfig } from '../components/history/hook';
import { History } from '../components/history/History';
import { banner } from '../utils/bin';
import { TextViewer } from '../components/TextViewer';

interface IndexPageProps {
  inputRef: React.MutableRefObject<HTMLInputElement>;
}

const IndexPage: React.FC<IndexPageProps> = ({ inputRef }) => {
  const containerRef = React.useRef(null);
  const {
    history,
    command,
    lastCommandIndex,
    setCommand,
    setHistory,
    clearHistory,
    setLastCommandIndex,
  } = useHistory([]);

  // 打开文本查看器的函数
  const openTextViewer = (content: string, title: string) => {
    setTextViewer({
      isOpen: true,
      content,
      title
    });
  };

  // 关闭文本查看器的函数
  const closeTextViewer = () => {
    setTextViewer({
      isOpen: false,
      content: '',
      title: ''
    });
  };

  const {
    language,
    path,
    setLanguage,
    setPath
  } = useConfig();

  // 文本查看器状态
  const [textViewer, setTextViewer] = React.useState<{
    isOpen: boolean;
    content: string;
    title: string;
  }>({
    isOpen: false,
    content: null,
    title: ''
  });

  const init = React.useCallback(() => setHistory(banner([], language)), []);

  React.useEffect(() => {
    init();
  }, [init]);

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.scrollIntoView();
      inputRef.current.focus({ preventScroll: true });
    }
  }, [history]);

  return (
    <>
      <Head>
        <title>{config.title}</title>
      </Head>

      {!textViewer.isOpen && (
        <div className="p-8 overflow-hidden h-full border-2 rounded border-light-yellow dark:border-dark-yellow">
          <div ref={containerRef} className="overflow-y-auto h-full">

            <History history={history} path={path} />
            <Input
              inputRef={inputRef}
              containerRef={containerRef}
              command={command}
              history={history}
              lastCommandIndex={lastCommandIndex}
              setCommand={setCommand}
              setHistory={setHistory}
              setLastCommandIndex={setLastCommandIndex}
              clearHistory={clearHistory}
              language={language}
              setLanguage={setLanguage}
              path={path}
              setPath={setPath}
              openTextViewer={openTextViewer}
            />
          </div>
        </div>
      )}

      {/* 文本查看器 */}
      {textViewer.isOpen && (
        <TextViewer
          inputRef={inputRef}
          content={textViewer.content}
          title={textViewer.title}
          onExit={closeTextViewer}
        />
      )}
    </>
  );
};

export default IndexPage;
