// src/components/admin/PayloadEditor.tsx
import { useState } from 'react';
import { db } from '../../db/database';
import type { ManagedPayload } from '../../types';

export default function PayloadEditor({ payload, onSave }: { payload?: ManagedPayload; onSave: () => void }) {
  const [form, setForm] = useState<Partial<ManagedPayload>>(payload || {});

  const save = async () => {
    const data = { ...form, id: form.id || crypto.randomUUID(), isCustom: true } as ManagedPayload;
    await db.payloads.put(data);
    onSave();
  };

  return (
    <div className="admin-editor">
      {/* Tab 1: 基本信息（名称、分类、难度、中间件、组件、前置条件） */}
      {/* Tab 2: 执行命令（动态数组） */}
      {/* Tab 3: 攻击链（动态步骤） */}
      {/* Tab 4: 结果分析 + 详细教学（富文本） */}
      <button onClick={save}>保存文章</button>
    </div>
  );
}
