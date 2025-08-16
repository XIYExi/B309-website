import * as bin from './bin';
import { getPathCompletions, getFileCompletions } from './fileSystem';

export const handleTabCompletion = (
  command: string,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
) => {
  // 分割命令和参数
  const parts = command.trim().split(' ');
  const commandName = parts[0];
  const args = parts.slice(1);
  
  // 如果是cd命令，进行路径补全
  if (commandName === 'cd' && args.length > 0) {
    const partialPath = args[args.length - 1];
    const completions = getPathCompletions(partialPath);
    
    if (completions.length === 1) {
      // 只有一个补全选项，直接补全
      const newArgs = [...args.slice(0, -1), completions[0]];
      setCommand(`${commandName} ${newArgs.join(' ')}`);
    } else if (completions.length > 1) {
      // 多个补全选项，显示所有选项
      console.log('Available completions:', completions.join(' '));
    }
    return;
  }
  
  // 如果是cat命令，进行文件补全
  if (commandName === 'cat' && args.length > 0) {
    const partialPath = args[args.length - 1];
    const completions = getFileCompletions(partialPath);
    
    if (completions.length === 1) {
      // 只有一个补全选项，直接补全
      const newArgs = [...args.slice(0, -1), completions[0]];
      setCommand(`${commandName} ${newArgs.join(' ')}`);
    } else if (completions.length > 1) {
      // 多个补全选项，显示所有选项
      console.log('Available completions:', completions.join(' '));
    }
    return;
  }
  
  // 其他命令使用原有的命令补全逻辑
  const commands = Object.keys(bin).filter((entry) =>
    entry.startsWith(command),
  );

  if (commands.length === 1) {
    setCommand(commands[0]);
  }
};
