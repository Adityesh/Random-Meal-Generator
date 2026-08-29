import { type ComponentProps, type FC, useMemo } from "react";

type YoutubeEmbedProps = Omit<
  {
    url?: string;
  } & ComponentProps<"iframe">,
  "src"
>;

const YoutubeEmbed: FC<YoutubeEmbedProps> = ({ url, ...props }) => {
  const embedUrl = useMemo(() => {
    if (!url) return null;
    try {
      const urlObj = new URL(url);
      let videoId = urlObj.searchParams.get("v");
      if (!videoId) return null;
      return `https://www.youtube.com/embed/${videoId}`;
    } catch (error) {
      return null;
    }
  }, [url]);

  if (!url || !embedUrl) return null;

  return (
    <iframe
      src={embedUrl}
      title={props.title || "Recipe video tutorial"}
      loading="lazy"
      {...props}
    ></iframe>
  );
};

export default YoutubeEmbed;
