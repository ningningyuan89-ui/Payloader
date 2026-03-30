// src/components/admin/CategoryManager.tsx
import { useState, useEffect } from 'react';
import { db } from '../../db/database';
import type { Category } from '../../types';

export default function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState<Partial<Category>>({});

  useEffect(() => {
    db.categories.toArray().then(setCategories);
  }, []);

  const addCategory = async () => {
    const cat: Category = {
      id: crypto.randomUUID(),
      ...newCategory,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Category;
    await db.categories.add(cat);
    setCategories(await db.categories.toArray());
    setNewCategory({});
  };

  // ... 省略编辑/删除/树状渲染逻辑（完整实现可根据需要扩展，UI 使用 Tailwind 或原有样式）
  return <div>分类管理面板（支持 Web应用攻防 → SQL/NoSQL注入 示例）</div>;
}
