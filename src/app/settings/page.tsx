
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { sendTestAlert } from "@/ai/flows/send-test-alert";
import { Loader2, Trash2 } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";


export default function SettingsPage() {
  const [isLoadingTest, setIsLoadingTest] = useState(false);
  const [emails, setEmails] = useState<string[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = translations[language].settings;


  const [volcanicActivityInterval, setVolcanicActivityInterval] = useState<number>(120);
  const [avalancheRiskInterval, setAvalancheRiskInterval] = useState<number>(180);
  const [notificationsSuspended, setNotificationsSuspended] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedEmails = localStorage.getItem("notification_emails");
    if (storedEmails) {
      setEmails(JSON.parse(storedEmails));
    } else {
      setEmails(["pablo.arce@outlook.com"]);
    }

    const storedVolcanicInterval = localStorage.getItem("volcanic_activity_interval");
    if (storedVolcanicInterval) {
        setVolcanicActivityInterval(JSON.parse(storedVolcanicInterval));
    } else {
        setVolcanicActivityInterval(120);
    }
    const storedAvalancheInterval = localStorage.getItem("avalanche_risk_interval");
    if (storedAvalancheInterval) {
        setAvalancheRiskInterval(JSON.parse(storedAvalancheInterval));
    } else {
        setAvalancheRiskInterval(180);
    }
    const storedSuspendedStatus = localStorage.getItem("notifications_suspended");
    if (storedSuspendedStatus) {
        setNotificationsSuspended(JSON.parse(storedSuspendedStatus));
    }

  }, []);

  useEffect(() => {
    if (isClient) {
      if (emails.length > 0) {
        localStorage.setItem("notification_emails", JSON.stringify(emails));
      } else {
        localStorage.removeItem("notification_emails");
      }
    }
  }, [emails, isClient]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("notifications_suspended", JSON.stringify(notificationsSuspended));
    }
  }, [notificationsSuspended, isClient]);


  const handleIntervalChange = (setter: React.Dispatch<React.SetStateAction<number>>, storageKey: string, toastDescription: string) => (value: string) => {
    const numericValue = parseInt(value, 10);
    setter(numericValue);
    localStorage.setItem(storageKey, JSON.stringify(numericValue));
    toast({
        title: t.analysisIntervals.intervalSavedToast.title,
        description: toastDescription.replace('{interval}', (numericValue / 60).toString()),
    });
  };

  const handleAddEmail = () => {
    if (newEmail && !emails.includes(newEmail) && /.+@.+\..+/.test(newEmail)) {
      setEmails([...emails, newEmail]);
      setNewEmail("");
    } else {
        toast({
            title: t.notifications.invalidEmailToast.title,
            description: t.notifications.invalidEmailToast.description,
            variant: "destructive"
        })
    }
  };

  const handleRemoveEmail = (emailToRemove: string) => {
    setEmails(emails.filter((email) => email !== emailToRemove));
  };


  const handleTestAlert = async () => {
    setIsLoadingTest(true);
    try {
        if (emails.length === 0) {
            toast({
                title: t.notifications.noEmailsToast.title,
                description: t.notifications.noEmailsToast.description,
                variant: "destructive"
            });
            return;
        }
        const result = await sendTestAlert({ emails: emails, isSuspended: notificationsSuspended });
        toast({
            title: t.notifications.testAlertSentToast.title,
            description: result.message,
        });
    } catch (error: any) {
        toast({
            title: t.notifications.testAlertErrorToast.title,
            description: error.message || t.notifications.testAlertErrorToast.description,
            variant: "destructive"
        });
    } finally {
        setIsLoadingTest(false);
    }
  }
  
  const intervalOptions = [
    { value: 120, label: `2 ${t.analysisIntervals.minutes}` },
    { value: 180, label: `3 ${t.analysisIntervals.minutes}` },
    { value: 240, label: `4 ${t.analysisIntervals.minutes}` },
    { value: 300, label: `5 ${t.analysisIntervals.minutes}` },
  ];

  return (
    <div className="container p-4 mx-auto space-y-8 md:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>

      {!isClient ? (
        <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>{t.notifications.title}</CardTitle>
                <CardDescription>{t.notifications.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                        <Label htmlFor="suspend-notifications" className="font-semibold">{t.notifications.suspendTitle}</Label>
                        <p className="text-sm text-muted-foreground">
                            {notificationsSuspended ? t.notifications.suspendDescriptionPaused : t.notifications.suspendDescriptionActive}
                        </p>
                    </div>
                    <Switch
                        id="suspend-notifications"
                        checked={notificationsSuspended}
                        onCheckedChange={setNotificationsSuspended}
                        aria-label="Suspend notifications"
                    />
                </div>

                <Separator />

                <div className="space-y-2">
                <Label htmlFor="email">{t.notifications.addEmailLabel}</Label>
                <div className="flex gap-2">
                    <Input id="email" type="email" placeholder="nuevo@correo.com" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && handleAddEmail()}
                    />
                    <Button onClick={handleAddEmail}>{t.notifications.addEmailButton}</Button>
                </div>
                </div>
                <div className="space-y-2">
                <Label>{t.notifications.registeredEmailsLabel}</Label>
                <Card className="overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>{t.notifications.emailTableHeader}</TableHead>
                                <TableHead className="text-right">{t.notifications.actionTableHeader}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {emails.length > 0 ? (
                                emails.map(email => (
                                    <TableRow key={email}>
                                        <TableCell className="font-medium">{email}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleRemoveEmail(email)}>
                                                <Trash2 className="w-4 h-4" />
                                                <span className="sr-only">Eliminar {email}</span>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={2} className="text-center text-muted-foreground">
                                        {t.notifications.noEmails}
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </Card>
                </div>
            </CardContent>
            <CardFooter className="mt-auto">
                <Button variant="outline" onClick={handleTestAlert} disabled={isLoadingTest}>
                {isLoadingTest ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                {t.notifications.sendTestAlertButton}
                </Button>
            </CardFooter>
            </Card>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>{t.analysisIntervals.title}</CardTitle>
                        <CardDescription>{t.analysisIntervals.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="volcanic-interval">{t.analysisIntervals.volcanicIntervalLabel}</Label>
                            <Select 
                                value={String(volcanicActivityInterval)} 
                                onValueChange={handleIntervalChange(setVolcanicActivityInterval, "volcanic_activity_interval", t.analysisIntervals.intervalSavedToast.volcanicDescription)}
                            >
                                <SelectTrigger id="volcanic-interval">
                                    <SelectValue placeholder={t.analysisIntervals.selectPlaceholder} />
                                </SelectTrigger>
                                <SelectContent>
                                    {intervalOptions.map(option => (
                                        <SelectItem key={option.value} value={String(option.value)}>{option.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="avalanche-interval">{t.analysisIntervals.avalancheIntervalLabel}</Label>
                            <Select 
                                value={String(avalancheRiskInterval)} 
                                onValueChange={handleIntervalChange(setAvalancheRiskInterval, "avalanche_risk_interval", t.analysisIntervals.intervalSavedToast.avalancheDescription)}
                            >
                                <SelectTrigger id="avalanche-interval">
                                    <SelectValue placeholder={t.analysisIntervals.selectPlaceholder} />
                                </SelectTrigger>
                                <SelectContent>
                                    {intervalOptions.map(option => (
                                        <SelectItem key={option.value} value={String(option.value)}>{option.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{t.language.title}</CardTitle>
                        <CardDescription>{t.language.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <LanguageToggle />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{t.appearance.title}</CardTitle>
                        <CardDescription>{t.appearance.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="theme-toggle">{t.appearance.themeLabel}</Label>
                            <ThemeToggle />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      )}
    </div>
  );
}

    