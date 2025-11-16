import { TagLabel, TagSlug } from "@/server/hono/schemas/tag.schemas";
import Tag from "./Tag";

type Props = {
  tags: Tag[];
  currentTagId: TagSlug;
}

type Tag = {
  label: TagLabel;
  id: TagSlug;
}

export default function TagList({ tags, currentTagId }: Props) {
  return (
    <div className="flex gap-2">
      {tags.map((tag) => (
        <Tag
          id={tag.id}
          label={tag.label}
          key={tag.id}
          currentTagId={currentTagId}
        />
      ))}
    </div>
  )
}
