import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type OperatorAvatarProps = { name: string; image?: string; className: string };

export function OperatorAvatar({ name, image, className }: OperatorAvatarProps) {
  return (
    <Avatar className={className}>
      <AvatarImage src={image} alt="" referrerPolicy="no-referrer" />
      <AvatarFallback className="bg-secondary text-[1em] text-foreground uppercase">
        {name.charAt(0)}
      </AvatarFallback>
    </Avatar>
  );
}
