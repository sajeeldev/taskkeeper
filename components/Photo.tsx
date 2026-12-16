import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Logo from "./Logo";
import styles from "./Photo.module.css";

type Props = {
  /** Path under public/, e.g. "/images/pillar-growth.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
};

/** A picture from public/, or a navy placeholder of the same shape while the file doesn't exist yet.
 *  Checked when the page is built, so dropping the file in and redeploying is enough. */
export default function Photo({ src, alt, width, height, sizes, className = "" }: Props) {
  const ratio = { aspectRatio: `${width} / ${height}` };
  if (fs.existsSync(path.join(process.cwd(), "public", src))) {
    return (
      <Image
        className={`${styles.img} ${className}`}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        style={ratio}
      />
    );
  }
  return (
    <div className={`${styles.ph} ${className}`} style={ratio} role="img" aria-label={alt}>
      <Logo />
    </div>
  );
}
