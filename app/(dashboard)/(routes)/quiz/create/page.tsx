import React from "react";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

import QuizCreation from "./_components/quiz-creation";

const Quiz = async ({ 
  searchParams 
}: {
  searchParams: {
    topic?: string;
  };
}) => {
  const { userId } = await auth();
  
  if (!userId) {
    redirect("/sign-in");
  }
  return <QuizCreation topic={searchParams.topic ?? ""} />;
};

export default Quiz;