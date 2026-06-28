"use client";

import { useGetAllTeamMembersQuery } from "@/store/features/founder/founderCollaborationApi";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { UserX } from "lucide-react";


const TeamSection = ({ id }: { id: string }) => {
  const { data, isLoading } = useGetAllTeamMembersQuery(id);

  const teamMembersData = data?.data;

  if (isLoading) {
    return (
      <div className="w-full py-10 space-y-4">
        <Skeleton className="h-10 w-full" />
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (!teamMembersData?.teamMembers?.length) {
    return (
      <div className="w-full py-10 flex flex-col items-center justify-center space-y-4 text-center">
        <div className="text-muted-foreground">
          <UserX className="w-12 h-12 mx-auto opacity-50" />
          <p className="mt-4 text-lg font-medium">No team members yet</p>
          <p className="text-sm">Add your first team member to get started</p>
        </div>
        {/* <Button>
          <Plus className="mr-2 h-4 w-4" />
          Invite Team Member
        </Button> */}
      </div>
    );
  }

  return (
    <div className="w-full py-10 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Team Members</h2>
        {/* <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Member
        </Button> */}
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[100px]">Profile</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teamMembersData.teamMembers.map((member) => (
              <TableRow key={member.user._id} className="hover:bg-muted/50">
                <TableCell>
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={member.user.profilePicture?.url}
                      alt={member.user.fullName}
                    />
                    <AvatarFallback>
                      {member.user.fullName?.[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="font-medium">
                  {member.user.fullName}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {member.user.email}
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {member.user.role || "Member"}
                  </span>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {member.joinedAt ? (
                    new Date(member.joinedAt).toLocaleDateString()
                  ) : (
                    <span className="text-muted-foreground/70">N/A</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TeamSection;
