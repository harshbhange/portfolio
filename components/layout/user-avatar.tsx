
import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "../ui/avatar";

type UserAvatarProps = {
    user: {
        name: string;
        email: string;
        image?: string | null;
    };
};

function getInitials(name: string) {
    if (!name?.trim()) return "U";

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("");
}

export default function UserAvatar({ user }: UserAvatarProps) {
    return (
        <Avatar>
            <AvatarImage
                src={user.image ?? undefined}
                alt={user.name}
            />
            <AvatarFallback>
                {getInitials(user.name)}
            </AvatarFallback>
        </Avatar>
    );
}
