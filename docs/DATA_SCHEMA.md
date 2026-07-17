# VITA松绑卡 Data Schema

## 1. 数据原则

第一版只使用本地数据：

- 问题库保存在 `src/data/questions.json`。
- 收藏、设置和当前活动进度保存在 `localStorage`。
- 不使用服务器、数据库、账号或第三方 API。
- 不保存用户回答。
- 不保存参与者姓名、昵称、头像、手机号、位置等个人信息。

## 2. 枚举定义

### 2.1 参与人数

```ts
export type GroupSize = "2" | "3-4" | "5-8" | "9+";
```

### 2.2 参与者关系

```ts
export type Relationship =
  | "new_friends"
  | "friends"
  | "team"
  | "close"
  | "mixed";
```

### 2.3 对话深度

```ts
export type DepthLevel = 1 | 2 | 3;
```

含义：

- `1`：轻松破冰
- `2`：自然了解
- `3`：深入一点

### 2.4 活动时长

```ts
export type DurationOption = "15" | "30" | "60" | "open";
```

### 2.5 问题安全等级

```ts
export type SafetyLevel = "low" | "medium" | "high";
```

高安全等级问题不代表危险，而是提醒主持人现场需要更尊重边界。高深度或高安全等级问题必须允许跳过。

## 3. 问题数据结构

```ts
export interface Question {
  id: string;
  text: string;
  followUps: string[];
  depth: DepthLevel;
  relationships: Relationship[];
  groupSizes: GroupSize[];
  durationFit: DurationOption[];
  tags: string[];
  safetyLevel: SafetyLevel;
  safetyTip?: string;
}
```

### 字段说明

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | 稳定唯一 ID，不随文案修改而改变 |
| `text` | string | 是 | 问题正文 |
| `followUps` | string[] | 是 | 追问列表，可为空数组 |
| `depth` | 1 / 2 / 3 | 是 | 问题深度 |
| `relationships` | Relationship[] | 是 | 适合的参与者关系 |
| `groupSizes` | GroupSize[] | 是 | 适合的人数 |
| `durationFit` | DurationOption[] | 是 | 适合的活动时长 |
| `tags` | string[] | 是 | 展示标签 |
| `safetyLevel` | SafetyLevel | 是 | 安全提示强度 |
| `safetyTip` | string | 否 | 针对该问题的边界提示 |

### 示例

```json
{
  "id": "q_001",
  "text": "最近有什么小事让你觉得生活还不错？",
  "followUps": ["它为什么会被你记住？", "你希望这种感觉多出现一点吗？"],
  "depth": 1,
  "relationships": ["new_friends", "friends", "team", "mixed"],
  "groupSizes": ["2", "3-4", "5-8", "9+"],
  "durationFit": ["15", "30", "60", "open"],
  "tags": ["破冰", "生活感"],
  "safetyLevel": "low"
}
```

## 4. 活动设置结构

```ts
export interface ActivitySettings {
  groupSize: GroupSize;
  relationship: Relationship;
  maxDepth: DepthLevel;
  duration: DurationOption;
}
```

默认值：

```ts
export const defaultSettings: ActivitySettings = {
  groupSize: "3-4",
  relationship: "friends",
  maxDepth: 2,
  duration: "30"
};
```

## 5. 当前活动结构

```ts
export interface ActivitySession {
  id: string;
  settings: ActivitySettings;
  questionQueue: string[];
  currentIndex: number;
  skippedQuestionIds: string[];
  shownQuestionIds: string[];
  startedAt: number;
  updatedAt: number;
  isEnded: boolean;
}
```

说明：

- `questionQueue` 保存本局已生成的题目 ID 顺序。
- `currentIndex` 指向当前题。
- `skippedQuestionIds` 用于记录跳过的问题。
- `shownQuestionIds` 用于防重复。
- 不保存回答内容。

## 6. 本地存储 Key

```ts
export const STORAGE_KEYS = {
  settings: "vita-card:settings",
  session: "vita-card:session",
  favorites: "vita-card:favorites"
} as const;
```

### 6.1 设置存储

```ts
localStorage["vita-card:settings"] = JSON.stringify(ActivitySettings)
```

### 6.2 当前活动存储

```ts
localStorage["vita-card:session"] = JSON.stringify(ActivitySession)
```

### 6.3 收藏存储

```ts
localStorage["vita-card:favorites"] = JSON.stringify(string[])
```

仅保存问题 ID 列表。

## 7. 抽题规则

### 7.1 过滤规则

问题需要满足：

- `relationship` 包含当前设置关系，或当前关系为 `mixed` 且问题适合混合关系。
- `groupSizes` 包含当前人数。
- `durationFit` 包含当前时长。
- `depth <= maxDepth`。

### 7.2 防重复

同一局活动中：

- `shownQuestionIds` 中的问题不得再次进入下一题。
- `skippedQuestionIds` 默认不再推荐。

### 7.3 深度递进

根据当前进度分段：

- 前 30%：优先 depth 1。
- 中间 40%：优先 depth 1-2。
- 后 30%：允许 depth 2-3，但不超过用户选择的 `maxDepth`。

如果高深度题不足，可回退到较低深度题。不得为了递进而突破用户设置的最大深度。

### 7.4 无题处理

当没有符合条件的问题时返回：

```ts
export interface QuestionResultEmpty {
  status: "empty";
  suggestions: string[];
}
```

建议文案包括：

- 降低对话深度。
- 放宽参与者关系。
- 调整活动时长。
- 选择更少限制的人数范围。

## 8. 错误处理

本地存储读取失败：

- 捕获 JSON parse 错误。
- 清除损坏的 key。
- 回退默认设置。

问题 ID 找不到：

- 从收藏或队列中过滤掉缺失 ID。
- 不中断页面。

题库为空：

- 显示空状态和维护提示。

## 9. 不允许的数据

第一版不得新增以下数据结构：

- 用户资料。
- 用户回答。
- 聊天消息。
- 评论。
- 上传文件。
- 位置数据。
- 设备标识。
- 远程分析事件。
- 支付订单。
