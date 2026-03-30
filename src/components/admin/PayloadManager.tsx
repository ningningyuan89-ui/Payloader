// src/components/admin/PayloadManager.tsx
import { useState, useEffect } from 'react';
import { db } from '../../db/database';
import PayloadEditor from './PayloadEditor';

export default function PayloadManager() {
  const [payloads, setPayloads] = useState<any[]>([]);

  useEffect(() => {
    db.payloads.toArray().then(setPayloads);
  }, []);

  return (
    <div>
      <h1>文章管理</h1>
      {/* 列表展示 + 编辑按钮 + “快速添加 Web应用攻防 → SQL/NoSQL注入 示例” 按钮 */}
      <PayloadEditor onSave={() => {}} />
    </div>
  );
}
