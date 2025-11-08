import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./button";
import { Switch } from "./switch";
import { Cookie, X } from "lucide-react";

export const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: true,
    marketing: true,
  });

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", JSON.stringify({
      necessary: true,
      analytics: true,
      marketing: true,
    }));
    setIsVisible(false);
  };

  const rejectAll = () => {
    localStorage.setItem("cookie-consent", JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
    }));
    setIsVisible(false);
  };

  const savePreferences = () => {
    localStorage.setItem("cookie-consent", JSON.stringify(preferences));
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="container mx-auto max-w-6xl">
            <div className="relative bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              
              <div className="relative p-6 md:p-8">
                {!showDetails ? (
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Cookie className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        We value your privacy
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
                        By clicking "Accept All", you consent to our use of cookies.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                      <Button
                        variant="outline"
                        onClick={() => setShowDetails(true)}
                        className="w-full sm:w-auto"
                      >
                        Customize
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={rejectAll}
                        className="w-full sm:w-auto"
                      >
                        Reject All
                      </Button>
                      <Button
                        onClick={acceptAll}
                        className="w-full sm:w-auto bg-primary hover:bg-primary/90"
                      >
                        Accept All
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-foreground">Cookie Preferences</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowDetails(false)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-muted/30">
                        <div className="flex-1 space-y-1">
                          <h4 className="font-medium text-foreground">Necessary Cookies</h4>
                          <p className="text-sm text-muted-foreground">
                            Required for the website to function properly. Cannot be disabled.
                          </p>
                        </div>
                        <Switch checked={true} disabled />
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50">
                        <div className="flex-1 space-y-1">
                          <h4 className="font-medium text-foreground">Analytics Cookies</h4>
                          <p className="text-sm text-muted-foreground">
                            Help us understand how visitors interact with our website.
                          </p>
                        </div>
                        <Switch
                          checked={preferences.analytics}
                          onCheckedChange={(checked) =>
                            setPreferences({ ...preferences, analytics: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50">
                        <div className="flex-1 space-y-1">
                          <h4 className="font-medium text-foreground">Marketing Cookies</h4>
                          <p className="text-sm text-muted-foreground">
                            Used to deliver personalized advertisements and measure their effectiveness.
                          </p>
                        </div>
                        <Switch
                          checked={preferences.marketing}
                          onCheckedChange={(checked) =>
                            setPreferences({ ...preferences, marketing: checked })
                          }
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 pt-4">
                      <Button
                        variant="outline"
                        onClick={rejectAll}
                        className="w-full sm:flex-1"
                      >
                        Reject All
                      </Button>
                      <Button
                        onClick={savePreferences}
                        className="w-full sm:flex-1 bg-primary hover:bg-primary/90"
                      >
                        Save Preferences
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
