import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Menu,
  Bell,
  Video,
  Mic,
  Home,
  PlaySquare,
  Users,
  History,
  Clock,
  ThumbsUp,
  Play,
  MoreHorizontal,
  ThumbsDown,
  Share,
  Download,
  Scissors,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function YouTubeClone() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 bg-[#0f0f0f] border-b border-gray-800">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-gray-800"
          >
            <Menu className="h-6 w-6" />
          </Button>
          <Link href="/" className="flex items-center gap-1">
            <div className="bg-red-600 rounded p-1">
              <Play className="h-4 w-4 fill-white text-white" />
            </div>
            <span className="text-xl font-semibold">WP Tutorials</span>
          </Link>
        </div>

        <div className="flex-1 max-w-2xl mx-8">
          <div className="flex">
            <Input
              placeholder="Search WordPress tutorials..."
              className="bg-[#121212] border-gray-600 text-white placeholder:text-gray-400 rounded-r-none"
            />
            <Button className="bg-[#222222] hover:bg-gray-700 border border-gray-600 rounded-l-none">
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="ml-2 text-white hover:bg-gray-800"
            >
              <Mic className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-gray-800"
          >
            <Video className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-gray-800"
          >
            <Bell className="h-6 w-6" />
          </Button>
          <Avatar className="h-8 w-8">
            <AvatarImage src="/placeholder.svg?height=32&width=32" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-[#0f0f0f] p-2 space-y-1">
          <div className="space-y-1">
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <Home className="mr-3 h-5 w-5" />
              Home
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <PlaySquare className="mr-3 h-5 w-5" />
              Shorts
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <Users className="mr-3 h-5 w-5" />
              Subscriptions
            </Button>
          </div>

          <Separator className="bg-gray-800" />

          <div className="space-y-1">
            <h3 className="px-3 py-2 text-sm font-medium text-gray-400">You</h3>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <History className="mr-3 h-5 w-5" />
              History
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <PlaySquare className="mr-3 h-5 w-5" />
              Your videos
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <Clock className="mr-3 h-5 w-5" />
              Watch later
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <ThumbsUp className="mr-3 h-5 w-5" />
              Liked videos
            </Button>
          </div>

          <Separator className="bg-gray-800" />

          <div className="space-y-1">
            <h3 className="px-3 py-2 text-sm font-medium text-gray-400">
              Subscriptions
            </h3>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <Avatar className="mr-3 h-6 w-6">
                <AvatarFallback className="text-xs">WP</AvatarFallback>
              </Avatar>
              WP Mastery
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white hover:bg-gray-800"
            >
              <Avatar className="mr-3 h-6 w-6">
                <AvatarFallback className="text-xs">ET</AvatarFallback>
              </Avatar>
              Elementor Tips
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Video Player Section */}
            <div className="lg:col-span-2 space-y-4">
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                <video
                  className="w-full h-full object-cover"
                  controls
                  poster="/placeholder.svg?height=480&width=854"
                >
                  <source src="#" type="video/mp4" />
                </video>
              </div>

              {/* Video Info */}
              <div className="space-y-4">
                <h1 className="text-xl font-semibold">
                  How to Build a WordPress Site in 30 Minutes (2025 Tutorial)
                </h1>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>WP</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">WP Mastery</p>
                      <p className="text-sm text-gray-400">215K subscribers</p>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-6">
                      Subscribe
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex bg-[#272727] rounded-full">
                      <Button
                        variant="ghost"
                        className="text-white hover:bg-gray-600 rounded-l-full"
                      >
                        <ThumbsUp className="h-5 w-5 mr-2" />
                        8.1K
                      </Button>
                      <Separator
                        orientation="vertical"
                        className="bg-gray-600 h-6 my-2"
                      />
                      <Button
                        variant="ghost"
                        className="text-white hover:bg-gray-600 rounded-r-full"
                      >
                        <ThumbsDown className="h-5 w-5" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      className="bg-[#272727] text-white hover:bg-gray-600 rounded-full"
                    >
                      <Share className="h-5 w-5 mr-2" />
                      Share
                    </Button>
                    <Button
                      variant="ghost"
                      className="bg-[#272727] text-white hover:bg-gray-600 rounded-full"
                    >
                      <Download className="h-5 w-5 mr-2" />
                      Download
                    </Button>
                    <Button
                      variant="ghost"
                      className="bg-[#272727] text-white hover:bg-gray-600 rounded-full"
                    >
                      <Scissors className="h-5 w-5 mr-2" />
                      Clip
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-[#272727] text-white hover:bg-gray-600 rounded-full"
                    >
                      <MoreHorizontal className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                <div className="bg-[#272727] rounded-lg p-3">
                  <div className="flex gap-2 text-sm text-gray-300 mb-2">
                    <span>540K views</span>
                    <span>3 weeks ago</span>
                    <span className="text-blue-400">#wordpress</span>
                    <span className="text-blue-400">#tutorial</span>
                    <span className="text-blue-400">#webdesign</span>
                  </div>
                  <p className="text-sm">
                    In this beginner-friendly WordPress tutorial, we walk
                    through how to create a full website in just 30 minutes.
                  </p>
                  <p className="text-sm mt-2">
                    🎓 Subscribe for weekly WP tips & tricks!
                  </p>
                </div>

                {/* Comments Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-medium">289 Comments</h3>
                    <Button
                      variant="ghost"
                      className="text-gray-400 hover:text-white"
                    >
                      Sort by
                    </Button>
                  </div>

                  <div className="flex gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <Input
                      placeholder="Leave a helpful comment..."
                      className="bg-transparent border-0 border-b border-gray-600 rounded-none text-white placeholder:text-gray-400"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>WP</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">
                            @WPMastery
                          </span>
                          <span className="text-xs text-gray-400">
                            3 weeks ago
                          </span>
                        </div>
                        <p className="text-sm">
                          Full site build tutorial + free theme download in the
                          description 👇
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Videos Sidebar */}
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-white text-black hover:bg-gray-200"
                >
                  All
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-gray-800"
                >
                  From WP Mastery
                </Button>
              </div>

              <div className="space-y-3">
                {[
                  {
                    title:
                      "How to Build a WordPress Site in 30 Minutes (2025 Tutorial)",
                    channel: "WP Mastery",
                    views: "540K views",
                    time: "3 weeks ago",
                    duration: "30:21",
                  },
                  {
                    title: "Top 10 Free WordPress Plugins for 2025",
                    channel: "Elementor Tips",
                    views: "1.2M views",
                    time: "2 months ago",
                    duration: "12:10",
                  },
                  {
                    title: "Beginner's Guide to WordPress SEO (2025)",
                    channel: "WP Mastery",
                    views: "300K views",
                    time: "1 month ago",
                    duration: "18:44",
                  },
                  {
                    title: "Build a Blog with WordPress – Start to Finish",
                    channel: "WP Coach",
                    views: "2.1M views",
                    time: "6 months ago",
                    duration: "40:00",
                  },
                ].map((video, index) => (
                  <div
                    key={index}
                    className="flex gap-2 cursor-pointer hover:bg-gray-800 p-2 rounded"
                  >
                    <div className="relative">
                      <Image
                        src="/placeholder.svg?height=94&width=168"
                        alt={video.title}
                        width={168}
                        height={94}
                        className="rounded-lg object-cover"
                      />
                      <span className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-xs px-1 rounded">
                        {video.duration}
                      </span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="text-sm font-medium line-clamp-2">
                        {video.title}
                      </h4>
                      <p className="text-xs text-gray-400">{video.channel}</p>
                      <p className="text-xs text-gray-400">
                        {video.views} • {video.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
