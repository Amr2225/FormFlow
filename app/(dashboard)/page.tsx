import { getForms, getFormStats } from "@/actions/form";
import CreateFormButton from "@/components/create-form-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Form } from "@/lib/generated/prisma";
import { formatDistance } from "date-fns";
import {
  ArrowRightIcon,
  ChartLineIcon,
  CheckCircleIcon,
  EyeIcon,
  FileCheckIcon,
  LinkIcon,
  PencilIcon,
  Users2Icon,
  XCircleIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className='container mx-auto pt-4'>
      <Suspense fallback={<StatsCards loading={true} />}>
        <CardStatsWrapper />
      </Suspense>

      <Separator className='my-6' />
      <h2 className='text-4xl font-bold col-span2'>Your Forms</h2>
      <Separator className='my-6' />
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        <CreateFormButton />
        <Suspense
          fallback={[1, 2, 3, 4].map((index) => (
            <FormCardSkeleton key={index} />
          ))}
        >
          <FormCards />
        </Suspense>
      </div>
    </div>
  );
}

async function CardStatsWrapper() {
  const stats = await getFormStats();

  return <StatsCards loading={false} data={stats} />;
}

interface StatsCardsProps {
  loading: boolean;
  data?: Awaited<ReturnType<typeof getFormStats>>;
}
function StatsCards({ loading, data }: StatsCardsProps) {
  return (
    <div className='w-full pt-8 gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
      <StatsCard
        title='Total Visits'
        helperText='All time form visits'
        icon={<Users2Icon className='text-blue-500' />}
        value={data?.visits.toLocaleString() ?? ""}
        loading={loading}
        className='shadow-md shadow-blue-600'
      />

      <StatsCard
        title='Total Submissions'
        helperText='All time form submissions'
        icon={<FileCheckIcon className='text-yellow-500' />}
        value={data?.submissions.toLocaleString() ?? ""}
        loading={loading}
        className='shadow-md shadow-yellow-600'
      />

      <StatsCard
        title='Submission Rate'
        helperText='Percentage of visits that resulted in a submission'
        icon={<ChartLineIcon className='text-green-500' />}
        value={data?.visits.toLocaleString() + "%" || ""}
        loading={loading}
        className='shadow-md shadow-green-600'
      />

      <StatsCard
        title='Bounce Rate'
        helperText='Visits that leaves without interacting'
        icon={<XIcon className='text-red-500' />}
        value={data?.visits.toLocaleString() ?? ""}
        loading={loading}
        className='shadow-md shadow-red-600'
      />
    </div>
  );
}

interface StatsCardProps {
  title: string;
  icon: React.ReactNode;
  value: string;
  loading: boolean;
  className: string;
  helperText: string;
}
function StatsCard({ title, icon, value, loading, className, helperText }: StatsCardProps) {
  return (
    <Card className={className}>
      <CardHeader className='flex flex-row items-center justify-between pb-2'>
        <CardTitle className='texft-sm font-medium text-muted-foreground'>{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className='text-2xl font-bold'>
          {loading && <Skeleton className='h-[32px]' />}
          {!loading && value}
        </div>
        <p className='text-xs text-muted-foreground pt-1'>{helperText}</p>
      </CardContent>
    </Card>
  );
}

function FormCardSkeleton() {
  return <Skeleton className='border-2 border-primary/20 h-[190px] w-full' />;
}

async function FormCards() {
  const forms = await getForms();

  return (
    <>
      {forms.map((form) => (
        <FormCard key={form.id} form={form} />
      ))}
    </>
  );
}

interface FormCardProps {
  form: Form;
}
function FormCard({ form }: FormCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 justify-between'>
          <span className='truncate font-bold'>{form.name}</span>
          {form.published ? <Badge>Published</Badge> : <Badge variant='destructive'>Draft</Badge>}
        </CardTitle>
        <CardDescription className='flex items-center justify-between text-muted-foreground text-sm'>
          {formatDistance(form.createdAt, new Date(), { addSuffix: true })}
          {form.published && (
            <span className='flex items-center gap-2'>
              <LinkIcon className='text-muted-foreground size-4' />
              <span>{form.visits.toLocaleString()}</span>

              <EyeIcon className='text-muted-foreground size-4' />
              <span>{form.submissions.toLocaleString()}</span>
            </span>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent className='h-[20px] truncate text-sm text-muted-foreground'>
        {form.description ?? "No description"}
      </CardContent>

      <CardFooter>
        {form.published ? (
          <Button asChild className='w-full mt-2 text-md gap-4'>
            <Link href={`/form/${form.id}`}>
              View Submissions
              <ArrowRightIcon className='text-muted-foreground size-4' />
            </Link>
          </Button>
        ) : (
          <Button asChild className='w-full mt-2 text-md gap-4'>
            <Link href={`/builder/${form.id}`}>
              Edit Form <PencilIcon className='text-muted-foreground size-4' />
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
