;
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { useGetTimelineByFounderQuery } from "@/store/features/founder/founderDashboardApi";

const Timeline = () => {
  const { data, isLoading } = useGetTimelineByFounderQuery();
    const timeline = data?.data;
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6 py-10">
      <h2 className="text-xl font-semibold">Project Timeline</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {timeline?.map((day) => (
            <div key={day.date} className="space-y-3">
              <h3 className="font-medium text-lg">
                {new Date(day.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </h3>
              
              <div className="space-y-4">
                {day.events.map((event) => (
                  <div key={event.id} className="flex gap-3 p-4 border rounded-lg">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={event.assignedUser?.profilePicture?.url} />
                      <AvatarFallback>
                        {event.assignedUser?.fullName?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between">
                        <h4 className="font-medium">{event.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          event.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : event.status === "in progress"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}>
                          {event.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {event.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="space-y-4">
          <Calendar
            mode="single"
            selected={new Date()}
            className="rounded-md border"
          />
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-3">Team Members</h3>
            <div className="space-y-3">
              {Array.from(
                new Set(
                  timeline?.flatMap((day) =>
                    day.events.map((event) => event.assignedUser)
                  )
                )
              )
                .filter(Boolean)
                .map((user) => (
                  <div key={user._id} className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.profilePicture?.url} />
                      <AvatarFallback>
                        {user.fullName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span>{user.fullName}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;