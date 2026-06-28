"use client";

import React from "react";
import { format } from "date-fns";
import {
  Briefcase,
  CalendarDays,
  CheckCircle,
  Clock,
  FileText,
  PenLine,
  Percent,
  Signature,
  User,
} from "lucide-react";
import {
  ContractsResponseType,
  useGetAllContractsQuery,
  useSignedContractMutation,
} from "@/store/features/contractApi";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import CardSkeleton from "@/components/CardSkeleton/CardSkeleton";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const ViewContracts = () => {
  const { data, isLoading } = useGetAllContractsQuery();
  const contracts = data?.data;

  if (isLoading) return <CardSkeleton />;

  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div className="flex flex-col flex-1 p-6 space-y-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg">
          <h1 className="text-lg font-semibold">
            View All Contracts for Startup
          </h1>
        </div>

        {!contracts?.length ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-xl font-medium">No Contracts Found</h2>
            <p className="text-muted-foreground">
              You don&apos;t have any contracts yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contracts.map((contract) => (
              <ContractCard key={contract._id} contract={contract} />
            ))}
          </div>
        )}
      </div>
    </RoleGuard>
  );
};

const ContractCard = ({ contract }: { contract: ContractsResponseType }) => {
  const [signContract] = useSignedContractMutation();

  const handleSignContract = async (contractId: string) => {
    try {
      await signContract(contractId).unwrap();
      toast.success("Contract signed successfully");
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("Error signing contract");
    }
  };

  return (
    <Card className="transition-shadow hover:shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="w-5 h-5 text-primary" />
              {contract.startupId.title}
            </CardTitle>
            <CardDescription className="mt-2">
              {contract.startupId.description}
            </CardDescription>
          </div>
          <Badge
            variant={contract.status === "active" ? "default" : "secondary"}
          >
            {contract.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <ContractDetail
            icon={<User className="w-4 h-4 text-muted-foreground" />}
            label="Skiller"
            value={contract.skiller.fullName}
          />
          <ContractDetail
            icon={<Percent className="w-4 h-4 text-muted-foreground" />}
            label="Equity"
            value={`${contract.terms.equityPercent}%`}
          />
          <ContractDetail
            icon={<Clock className="w-4 h-4 text-muted-foreground" />}
            label="Vesting"
            value={`${contract.terms.vestingMonths} months`}
          />
          <ContractDetail
            icon={<Briefcase className="w-4 h-4 text-muted-foreground" />}
            label="IP Clause"
            value={contract.terms.ipClause ? "Yes" : "No"}
          />
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="w-4 h-4" />
          <span>
            Created: {format(new Date(contract.createdAt), "MM/dd/yyyy")}
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex-col justify-between gap-6">
        <div className="flex items-center justify-between gap-2 text-sm">
          {contract.skillerSignedAt && contract.founderSignedAt ? (
            <div className="flex items-center text-green-500">
              <CheckCircle className="w-4 h-4 mr-1" />
              Fully executed
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div
                className={`flex items-center ${
                  contract.skillerSignedAt
                    ? "text-green-500"
                    : "text-yellow-500"
                }`}
              >
                <Signature className="w-4 h-4 mr-1" />
                Skiller {contract.skillerSignedAt ? "signed" : "pending"}
              </div>
              <div
                className={`flex items-center ${
                  contract.founderSignedAt
                    ? "text-green-500"
                    : "text-yellow-500"
                }`}
              >
                <Signature className="w-4 h-4 mr-1" />
                Founder {contract.founderSignedAt ? "signed" : "pending"}
              </div>
            </div>
          )}
        </div>

        {!contract.founderSignedAt && (
          <Button
            size="sm"
            onClick={() => handleSignContract(contract._id)}
            className="gap-1 w-full"
          >
            <PenLine className="w-4 h-4" />
            Sign as Founder
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

const ContractDetail = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex items-center gap-2">
    {icon}
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p>{value}</p>
    </div>
  </div>
);

export default ViewContracts;
