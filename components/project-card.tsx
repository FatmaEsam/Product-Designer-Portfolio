"use client"

import Image from "next/image"
import Link from "next/link"

interface ProjectCardProps {
  title: string
  date: string
  imageSrc: string
  href: string
  isVideo?: boolean
}

export function ProjectCard({ title, date, imageSrc, href, isVideo = false }: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="group relative block w-full overflow-hidden"
      data-cursor-text="View Case Study"
    >
      <div className="mb-4 flex items-center justify-between px-6 md:px-12 lg:px-20">
        <h3 className="text-lg font-medium tracking-tight md:text-xl">{title}</h3>
        <span className="font-mono text-xs text-muted-foreground">{date}</span>
      </div>
      
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-card">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          unoptimized={isVideo}
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
      </div>
    </Link>
  )
}
