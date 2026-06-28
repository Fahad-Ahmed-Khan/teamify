import Collaboration from "@/components/Collaborations/investor/Collaboration";
import React from "react";
interface CollaborationPageProps {
  params: {
    id: string;
  };
}

export default function CollaborationPage({ params }: CollaborationPageProps) {
  const collaborationId = params.id;

  return (
    <Collaboration id={collaborationId} />
  );
}
