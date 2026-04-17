"use client"

import Image from "next/image"

interface ArchiveItemProps {
  title: string
  imageSrc: string
  href: string
}

export function ArchiveItem({ title, imageSrc, href }: ArchiveItemProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      data-cursor-text="View on Behance"
    >
      <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-lg bg-card">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
      </div>
      <h4 className="text-sm font-medium tracking-tight">{title}</h4>
    </a>
  )
}
