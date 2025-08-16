// 文件系统模块 - 定义网站的文件系统结构

// 文件系统节点接口
export interface FileSystemNode {
  name: string;           // 节点名称
  type: 'file' | 'dir';  // 节点类型：文件或目录
  content?: string;       // 文件内容（仅文件有）
  children?: FileSystemNode[]; // 子节点（仅目录有）
  path: string;           // 完整路径
}

// 文件系统根目录
export const fileSystem: FileSystemNode = {
  name: '/',
  type: 'dir',
  path: '/',
  children: [
    {
      name: 'project',
      type: 'dir',
      path: '/project',
      children: [
        {
          name: 'b309',
          type: 'dir',
          path: '/project/b309',
          children: [
            {
              name: 'b309.page',
              type: 'file',
              path: '/project/b309/b309.page'
            }
          ]
        },
        {
          name: 'ai-research',
          type: 'dir',
          path: '/project/ai-research',
          children: [
            {
              name: 'ai-research.page',
              type: 'file',
              path: '/project/ai-research/ai-research.page'
            }
          ]
        }
      ]
    },
    {
      name: 'about',
      type: 'dir',
      path: '/about',
      children: [
        {
          name: 'team.page',
          type: 'file',
          path: '/about/team.page'
        },
        {
          name: 'history.page',
          type: 'file',
          path: '/about/history.page'
        }
      ]
    },
    {
      name: 'research',
      type: 'dir',
      path: '/research',
      children: [
        {
          name: 'papers.page',
          type: 'file',
          path: '/research/papers.page'
        },
        {
          name: 'patents.page',
          type: 'file',
          path: '/research/patents.page'
        }
      ]
    },
    {
      name: 'contact.page',
      type: 'file',
      path: '/contact.page'
    }
  ]
};

// 根据路径获取文件系统节点
export function getNodeByPath(path: string): FileSystemNode | null {
  if (path === '/' || path === '~' || path === '') {
    return fileSystem;
  }

  const pathParts = path.split('/').filter(part => part !== '');
  let currentNode: FileSystemNode = fileSystem;

  for (const part of pathParts) {
    if (part === '..') {
      // 处理返回上级目录
      if (currentNode.path === '/') {
        return null; // 已经在根目录
      }
      const parentPath = currentNode.path.split('/').slice(0, -1).join('/') || '/';
      currentNode = getNodeByPath(parentPath) || fileSystem;
      continue;
    }

    if (part === '~') {
      currentNode = fileSystem;
      continue;
    }

    if (currentNode.children) {
      const child = currentNode.children.find(node => node.name === part);
      if (child) {
        currentNode = child;
      } else {
        return null; // 路径不存在
      }
    } else {
      return null; // 当前节点不是目录
    }
  }

  return currentNode;
}

// 获取目录下的所有子项（用于ls命令）
export function getDirectoryContents(path: string): FileSystemNode[] {
  const node = getNodeByPath(path);
  if (node && node.type === 'dir' && node.children) {
    return node.children;
  }
  return [];
}

// 检查路径是否存在
export function pathExists(path: string): boolean {
  return getNodeByPath(path) !== null;
}

// 获取所有可能的路径补全（用于cd命令）
export function getPathCompletions(partialPath: string): string[] {
  const completions: string[] = [];
  
  if (partialPath === '' || partialPath === '/') {
    // 根目录下的所有子目录
    if (fileSystem.children) {
      fileSystem.children.forEach(child => {
        if (child.type === 'dir') {
          completions.push(child.name);
        }
      });
    }
    return completions;
  }

  // 处理相对路径和绝对路径
  let basePath = '/';
  let partialName = partialPath;
  
  if (partialPath.includes('/')) {
    const pathParts = partialPath.split('/').filter(part => part !== '');
    if (pathParts.length > 1) {
      basePath = '/' + pathParts.slice(0, -1).join('/');
      partialName = pathParts[pathParts.length - 1];
    }
  }
  
  const parentNode = getNodeByPath(basePath);
  if (parentNode && parentNode.type === 'dir' && parentNode.children) {
    parentNode.children.forEach(child => {
      if (child.type === 'dir' && child.name.startsWith(partialName)) {
        completions.push(child.name);
      }
    });
  }

  return completions;
}

// 获取所有可能的文件补全（用于cat命令）
export function getFileCompletions(partialPath: string): string[] {
  const completions: string[] = [];
  
  if (partialPath === '' || partialPath === '/') {
    // 根目录下的所有文件
    if (fileSystem.children) {
      fileSystem.children.forEach(child => {
        if (child.type === 'file') {
          completions.push(child.name);
        } else if (child.type === 'dir') {
          completions.push(child.name + '/');
        }
      });
    }
    return completions;
  }

  // 处理相对路径和绝对路径
  let basePath = '/';
  let partialName = partialPath;
  
  if (partialPath.includes('/')) {
    const pathParts = partialPath.split('/').filter(part => part !== '');
    if (pathParts.length > 1) {
      basePath = '/' + pathParts.slice(0, -1).join('/');
      partialName = pathParts[pathParts.length - 1];
    }
  }
  
  const parentNode = getNodeByPath(basePath);
  if (parentNode && parentNode.type === 'dir' && parentNode.children) {
    parentNode.children.forEach(child => {
      if (child.name.startsWith(partialName)) {
        if (child.type === 'file') {
          completions.push(child.name);
        } else if (child.type === 'dir') {
          completions.push(child.name + '/');
        }
      }
    });
  }

  return completions;
}
