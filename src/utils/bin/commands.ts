// List of commands that do not require API calls

import * as bin from './index';
import config from '../../../config.json';
import { Agent } from 'http';
import { getNodeByPath, getDirectoryContents, pathExists } from '../fileSystem';
import { getPageContent } from '../pageContent';

// Help
export const help = async (args: string[], language: string): Promise<string> => {
  const commands = Object.keys(bin).sort().join(', ');
  var c = '';
  for (let i = 1; i <= Object.keys(bin).sort().length; i++) {
    if (i % 7 === 0) {
      c += Object.keys(bin).sort()[i - 1] + '\n';
    } else {
      c += Object.keys(bin).sort()[i - 1] + ' ';
    }
  }

  if (language === 'en')
    return `Welcome! Here are all the available commands:
  \n${c}\n
  [tab]: trigger completion.
  [ctrl+l]/clear: clear terminal.\n
  Type 'sumfetch' to display summary.
  
  File System Commands:
  - cd [directory]: change directory
  - ls: list directory contents
  - cat [file]: display file contents
  - pwd: show current directory
  
  Navigation:
  - Use 'cd' to navigate directories
  - Use 'ls' to see available files and folders
  - Use 'cat' to read .page files
  - Use [tab] for path and file completion
  `;
  else 
    return `欢迎！以下是所有可用的命令:
  \n${c}\n
  [tab]: 快速补全.
  [ctrl+l]/clear: 清空命令行.\n
  键入 'sumfetch' 以显示摘要.
  
  文件系统命令:
  - cd [目录]: 切换目录
  - ls: 列出目录内容
  - cat [文件]: 显示文件内容
  - pwd: 显示当前目录
  
  导航说明:
  - 使用 'cd' 命令导航目录
  - 使用 'ls' 查看可用的文件和文件夹
  - 使用 'cat' 读取 .page 文件
  - 使用 [tab] 进行路径和文件补全
  `;
};



// zh 切换中文
export const zh = async (args: string[], language: string): Promise<string> => {
  return '语言切换成中文👌';
}

// en 切换英文
export const en = async (args: string[], language: string): Promise<string> => {
  return 'switch language to english👌.';
}




// Redirection
export const repo = async (args: string[], language: string): Promise<string> => {
  window.open(`${config.repo}`);
  return type(language, 'Opening Github repository...', '打开Github仓库...');
};

// About
export const about = async (args: string[], language): Promise<string> => {
  return type(language ,`Hi, I am ${config.name} assistant. 
Welcome to our website!
More about me👇:
'sumfetch' - short summary.
'resume' - my latest resume.
'readme' - my github readme.` ,
`你好，我是${config.name}助理,
欢迎来到我们的网站！
了解更多信息👇：
'sumfetch' - 实验室简介。
'resume' - 最新的详细介绍。
'readme' - 我们的 github readme
`);
};

export const resume = async (args: string[],language): Promise<string> => {
  window.open(`${config.resume_url}`);
  return type(language, 'Opening resume...', '打开简介...');
};

// Donate
export const donate = async (args: string[], language): Promise<string> => {
  return type(language, `thank you for your interest. 
here are the ways you can support my work:
- <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.donate_urls.paypal}" target="_blank">paypal</a></u>
- <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.donate_urls.patreon}" target="_blank">patreon</a></u>
`, `感谢您的关注. 
您的支持会给予我们更多动力💪：
- <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.donate_urls.paypal}" target="_blank">paypal</a></u>
- <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.donate_urls.patreon}" target="_blank">patreon</a></u>`);
};

// Contact
export const email = async (args: string[]): Promise<string> => {
  window.open(`mailto:${config.email}`);
  return `Opening mailto:${config.email}...`;
};

export const github = async (args: string[]): Promise<string> => {
  window.open(`https://github.com/${config.social.github}/`);

  return 'Opening github...';
};

// Search
export const baidu = async (args: string[], language): Promise<string> => {
  window.open(`https://www.baidu.com/s?wd=${args.join(' ')}`);
  return type(language, `Now search baidu for ${args.join(' ')}`, `百度搜索 ${args.join(' ')}`)
}


export const bing = async (args: string[], language: string): Promise<string> => {
  window.open(`https://bing.com/search?q=${args.join(' ')}`);
  return type(language, `Wow, really? You are using bing for ${args.join(' ')}?`, `Bing搜索 ${args.join(' ')}`);
};



// Typical linux commands
export const echo = async (args: string[], language: string): Promise<string> => {
  return args.join(' ');
};

export const whoami = async (args: string[], language: string): Promise<string> => {
  return `${config.ps1_username}`;
};

export const ls = async (args: string[], language: string, path?:string): Promise<string> => {
  // 获取当前路径，如果没有指定则使用根目录
  const currentPath = path || '/';
  
  // 获取目录内容
  const contents = getDirectoryContents(currentPath);
  
  if (contents.length === 0) {
    return type(language, 'Directory is empty.', '目录为空。');
  }
  
  // 格式化输出，目录显示为绿色，文件显示为白色
  let output = '';
  contents.forEach(item => {
    if (item.type === 'dir') {
      // 目录显示为绿色，表示有子页面
      output += `<span class="text-green-500">${item.name}/</span>  `;
    } else {
      // 文件显示为白色
      output += `<span class="text-white">${item.name}</span>  `;
    }
  });
  
  return output;
};

export const cd = async (args: string[], language: string, setPath?:any, currentPath?: string): Promise<string> => {
  if (args.length === 0) {
    // 没有参数时返回根目录
    setPath('/');
    return '';
  }
  
  if (args.length === 1) {
    const targetPath = args[0];
    
    // 处理特殊路径
    if (targetPath === '~' || targetPath === '') {
      setPath('/');
      return '';
    }
    
    if (targetPath === '..') {
      // 返回上级目录
      if (!currentPath || currentPath === '/') {
        return type(language, 'Already at root directory.', '已经在根目录。');
      }
      const parentPath = currentPath.split('/').slice(0, -1).join('/') || '/';
      setPath(parentPath);
      return '';
    }
    
    // 处理相对路径
    let newPath: string;
    if (targetPath.startsWith('/')) {
      // 绝对路径
      newPath = targetPath;
    } else {
      // 相对路径
      const basePath = currentPath || '/';
      newPath = basePath === '/' ? `/${targetPath}` : `${basePath}/${targetPath}`;
    }
    
    // 检查路径是否存在且是目录
    if (pathExists(newPath)) {
      const node = getNodeByPath(newPath);
      if (node && node.type === 'dir') {
        setPath(newPath);
        return '';
      } else {
        return type(language, `${newPath} is not a directory.`, `${newPath} 不是一个目录。`);
      }
    } else {
      return type(language, `Directory ${newPath} does not exist.`, `目录 ${newPath} 不存在。`);
    }
  }
  
  return type(language, 'Usage: cd [directory]', '用法: cd [目录]');
};

export const date = async (args: string[]): Promise<string> => {
  return new Date().toString();
};

export const vi = async (args: string[], language: string, path?: string): Promise<string> => {
  return `woah, you still use 'vi'? just try 'vim'.`;
};

export const vim = async (args: string[], language: string, path?: string): Promise<string> => {
  return `'vim' is so outdated. how about 'nvim'?`;
};

export const nvim = async (args: string[]): Promise<string> => {
  return `'nvim'? too fancy. why not 'emacs'?`;
};

export const emacs = async (args?: string[]): Promise<string> => {
  return `you know what? just use vscode.`;
};

// 添加cat命令用于查看文件内容
export const cat = async (args: string[], language: string, path?: string): Promise<string> => {
  if (args.length === 0) {
    return type(language, 'Usage: cat [file]', '用法: cat [文件]');
  }
  
  const filePath = args[0];
  let fullPath: string;
  
  // 处理路径
  if (filePath.startsWith('/')) {
    // 绝对路径
    fullPath = filePath;
  } else {
    // 相对路径
    const currentPath = path || '/';
    fullPath = currentPath === '/' ? `/${filePath}` : `${currentPath}/${filePath}`;
  }
  
  // 检查文件是否存在
  if (!pathExists(fullPath)) {
    return type(language, `File ${fullPath} does not exist.`, `文件 ${fullPath} 不存在。`);
  }
  
  const node = getNodeByPath(fullPath);
  if (!node || node.type !== 'file') {
    return type(language, `${fullPath} is not a file.`, `${fullPath} 不是一个文件。`);
  }
  
  // 从页面内容管理模块获取内容
  const pageContent = getPageContent(fullPath);
  if (pageContent) {
    return pageContent.content;
  }
  
  return type(language, 'File is empty.', '文件为空。');
};

// 添加pwd命令用于显示当前目录
export const pwd = async (args: string[], language: string, path?: string): Promise<string> => {
  const currentPath = path || '/';
  return currentPath;
};

export const sudo = async (args?: string[], language?: string): Promise<string> => {
  // window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank'); // ...I'm sorry
  return type(language, `Permission denied: with little power comes... no responsibility? `, `认证失败: 权限认证失败...`);
};

// Banner
export const banner = (args?: string[], language?: string): string => {
  return type(language, `
██████╗ ██████╗  ██████╗  █████╗     ██╗    ██╗███████╗██████╗ ███████╗██╗████████╗███████╗
██╔══██╗╚════██╗██╔═████╗██╔══██╗    ██║    ██║██╔════╝██╔══██╗██╔════╝██║╚══██╔══╝██╔════╝
██████╔╝ █████╔╝██║██╔██║╚██████║    ██║ █╗ ██║█████╗  ██████╔╝███████╗██║   ██║   █████╗  
██╔══██╗ ╚═══██╗████╔╝██║ ╚═══██║    ██║███╗██║██╔══╝  ██╔══██╗╚════██║██║   ██║   ██╔══╝  
██████╔╝██████╔╝╚██████╔╝ █████╔╝    ╚███╔███╔╝███████╗██████╔╝███████║██║   ██║   ███████╗
╚═════╝ ╚═════╝  ╚═════╝  ╚════╝      ╚══╝╚══╝ ╚══════╝╚═════╝ ╚══════╝╚═╝   ╚═╝   ╚══════╝

Type 'help' to see the list of available commands.
Type 'sumfetch' to display summary.
Type 'repo' or click <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.repo}" target="_blank">here</a></u> for the Github repository.
`, `
██████╗ ██████╗  ██████╗  █████╗     ██╗    ██╗███████╗██████╗ ███████╗██╗████████╗███████╗
██╔══██╗╚════██╗██╔═████╗██╔══██╗    ██║    ██║██╔════╝██╔══██╗██╔════╝██║╚══██╔══╝██╔════╝
██████╔╝ █████╔╝██║██╔██║╚██████║    ██║ █╗ ██║█████╗  ██████╔╝███████╗██║   ██║   █████╗  
██╔══██╗ ╚═══██╗████╔╝██║ ╚═══██║    ██║███╗██║██╔══╝  ██╔══██╗╚════██║██║   ██║   ██╔══╝  
██████╔╝██████╔╝╚██████╔╝ █████╔╝    ╚███╔███╔╝███████╗██████╔╝███████║██║   ██║   ███████╗
╚═════╝ ╚═════╝  ╚═════╝  ╚════╝      ╚══╝╚══╝ ╚══════╝╚═════╝ ╚══════╝╚═╝   ╚═╝   ╚══════╝

键入 'help' 来查看可输入的命令.
键入 'sumfetch' 来查看实验室简介.
键入 'repo' 或点击 <u><a class="text-light-blue dark:text-dark-blue underline" href="${config.repo}" target="_blank">here</a></u> 来访问 Github 仓库.
`);
};


const type = (language, en, zh) => {
  return language === 'zh' ? zh : en;
}