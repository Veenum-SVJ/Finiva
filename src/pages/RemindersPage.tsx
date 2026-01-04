import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { getUpcomingReminders, FILING_REMINDERS } from '@/utils/legalReferences';
import type { FilingReminder } from '@/types/tax';
import { ArrowLeft, Calendar, Bell, AlertCircle } from 'lucide-react';

export default function RemindersPage() {
  const navigate = useNavigate();
  const [upcomingReminders, setUpcomingReminders] = useState<FilingReminder[]>([]);
  const [allReminders, setAllReminders] = useState<FilingReminder[]>([]);

  useEffect(() => {
    setUpcomingReminders(getUpcomingReminders());
    setAllReminders(FILING_REMINDERS);
  }, []);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'pit':
        return 'bg-chart-1 text-white';
      case 'cit':
        return 'bg-chart-2 text-white';
      case 'vat':
        return 'bg-chart-3 text-white';
      case 'wht':
        return 'bg-chart-4 text-white';
      default:
        return 'bg-muted text-foreground';
    }
  };

  const getDaysUntil = (dueDate: string): number => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const isOverdue = (dueDate: string): boolean => {
    return getDaysUntil(dueDate) < 0;
  };

  const isUpcoming = (dueDate: string): boolean => {
    const days = getDaysUntil(dueDate);
    return days >= 0 && days <= 30;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Filing Reminders</h1>
          </div>
          <p className="text-muted-foreground">
            Important tax filing deadlines and reminders for 2026
          </p>
        </div>

        {/* Upcoming Reminders */}
        {upcomingReminders.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Upcoming Deadlines (Next 90 Days)</h2>
            <div className="space-y-4">
              {upcomingReminders.map((reminder) => {
                const daysUntil = getDaysUntil(reminder.dueDate);
                const urgent = daysUntil <= 7;

                return (
                  <Card key={reminder.id} className={urgent ? 'border-destructive' : ''}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CardTitle className="text-lg">{reminder.title}</CardTitle>
                            <Badge className={getCategoryColor(reminder.category)}>
                              {reminder.category.toUpperCase()}
                            </Badge>
                            {urgent && (
                              <Badge variant="destructive">
                                <AlertCircle className="w-3 h-3 mr-1" />
                                Urgent
                              </Badge>
                            )}
                          </div>
                          <CardDescription>{reminder.description}</CardDescription>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-sm text-muted-foreground">Due Date</p>
                          <p className="font-semibold">
                            {new Date(reminder.dueDate).toLocaleDateString('en-NG', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </p>
                          <p className={`text-sm mt-1 ${urgent ? 'text-destructive font-semibold' : 'text-muted-foreground'}`}>
                            {daysUntil === 0 ? 'Due today' : daysUntil === 1 ? 'Due tomorrow' : `${daysUntil} days left`}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* All Reminders */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">All Filing Deadlines</h2>
          <div className="space-y-4">
            {allReminders.map((reminder) => {
              const daysUntil = getDaysUntil(reminder.dueDate);
              const overdue = isOverdue(reminder.dueDate);
              const upcoming = isUpcoming(reminder.dueDate);

              return (
                <Card key={reminder.id} className={overdue ? 'opacity-60' : ''}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{reminder.title}</CardTitle>
                          <Badge className={getCategoryColor(reminder.category)}>
                            {reminder.category.toUpperCase()}
                          </Badge>
                          {overdue && <Badge variant="outline">Past</Badge>}
                          {upcoming && <Badge variant="default">Upcoming</Badge>}
                        </div>
                        <CardDescription>{reminder.description}</CardDescription>
                      </div>
                      <div className="text-right ml-4">
                        <p className="text-sm text-muted-foreground">Due Date</p>
                        <p className="font-semibold">
                          {new Date(reminder.dueDate).toLocaleDateString('en-NG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                        {!overdue && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {daysUntil === 0 ? 'Due today' : daysUntil === 1 ? 'Due tomorrow' : `${daysUntil} days`}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Information Alert */}
        <Alert>
          <Calendar className="w-4 h-4" />
          <AlertDescription>
            These are general filing deadlines. Your specific deadlines may vary based on your 
            financial year end and registration date. Always confirm with your State Internal Revenue Service.
          </AlertDescription>
        </Alert>

        {/* Action Button */}
        <div className="flex justify-center mt-8">
          <Button size="lg" onClick={() => navigate('/calculator')}>
            Calculate Your Tax
          </Button>
        </div>
      </div>
    </div>
  );
}
