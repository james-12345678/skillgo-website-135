import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { WaitingListForm } from "@/components/WaitingListForm";
import Footer from "@/components/Footer";

const OurPrograms = () => {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03) 0%, transparent 50%, rgba(251, 191, 36, 0.03) 100%)'}}>
      {/* Hero Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-br from-logo-blue to-logo-gold bg-clip-text text-transparent">
                Our Programs
              </span>
            </h1>
            <p className="text-lg text-foreground/80 mb-12">
              Transform your skills with industry-leading AI programs designed for modern learners
            </p>
          </div>
        </div>
      </section>

      {/* Applied AI Product Engineering Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto">
            <p className="text-center text-logo-blue mb-8 font-bold text-lg">
              Applied AI Product Engineering Short Course
            </p>
            <Dialog>
              <div className="p-8 rounded-lg bg-gradient-to-br from-white via-logo-blue/5 to-logo-gold/5 border border-logo-gold/30 shadow-sm">
                <h2 className="text-center text-foreground font-bold mb-6 text-2xl">
                  In need of expert training?
                </h2>

                <p className="text-sm sm:text-base font-semibold text-foreground mb-3">
                  Exclusive 4-week virtual AI incubator for beginners to build with AI
                </p>

                <p className="text-xs sm:text-sm text-foreground/75 mb-4 leading-relaxed">
                  <span className="text-logo-blue font-semibold">Airtable</span>. <span className="text-logo-blue font-semibold">Make</span>. <span className="text-logo-blue font-semibold">OpenAI</span>. <span className="text-logo-blue font-semibold">Glide</span>.<br />
                  Prove it through the <span className="bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent font-semibold">SkillGo Engine</span>.
                </p>

                <div className="flex flex-col gap-2 text-xs sm:text-sm text-foreground mb-6">
                  <p>AI is the tool.</p>
                  <p>Your ability to use it is the edge.</p>
                  <p className="mt-2">Execution. Proof. Results.</p>
                </div>

                <DialogTrigger asChild>
                  <Button
                    size="sm"
                    className="w-full bg-white border border-logo-blue text-logo-blue hover:bg-logo-blue/5 font-bold mb-3"
                  >
                    Join Next Cohort <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </DialogTrigger>

                <Button
                  asChild
                  size="sm"
                  className="w-full bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white font-bold"
                >
                  <Link to="/ai-incubator">Become a Mentor <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>

              <DialogContent>
                <DialogTitle>Join Our Upcoming Cohort</DialogTitle>
                <WaitingListForm />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurPrograms;
