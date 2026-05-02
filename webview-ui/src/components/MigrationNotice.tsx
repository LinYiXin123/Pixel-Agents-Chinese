import { Button } from './ui/Button.js';

interface MigrationNoticeProps {
  onDismiss: () => void;
}

export function MigrationNotice({ onDismiss }: MigrationNoticeProps) {
  return (
    <div
      className="absolute inset-0 bg-black/70 flex items-center justify-center z-100"
      onClick={onDismiss}
    >
      <div
        className="pixel-panel py-24 px-32 max-w-xl text-center leading-[1.3]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-5xl mb-12 text-accent">很抱歉给你带来不便</div>
        <p className="text-xl m-0 mb-12">
          我们刚刚迁移到完全开源的素材资源，所有内容都重新制作了一遍。
          很遗憾，这意味着你之前的布局需要被重置。
        </p>
        <p className="text-xl m-0 mb-12">对此我们非常抱歉。</p>
        <p className="text-xl m-0 mb-12">
          好消息是，这只会发生一次，也为后续真正值得期待的新功能铺平了道路。
        </p>
        <p className="text-xl m-0 mb-20">敬请期待，感谢使用 Pixel Agents！</p>
        <Button variant="accent" size="xl" onClick={onDismiss}>
          知道了
        </Button>
      </div>
    </div>
  );
}
