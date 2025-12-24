'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TechFlow',
  tagline: 'Streamline your workflow with intelligent automation and powerful analytics',
  description: 'Empowering teams with cutting-edge SaaS solutions for modern businesses.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Media
  socialLinks: [
    { platform: 'GitHub', href: 'https://github.com', icon: 'github' },
    { platform: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  ],

  // Contact
  contactEmail: 'hello@techflow.com',
  supportEmail: 'support@techflow.com',

  // Copyright
  copyrightYear: '2024',
  copyrightText: 'All rights reserved.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-primary">
                  <span data-editable="companyName">{config.companyName}</span>
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                <span data-editable="description">{config.description}</span>
              </p>

              {/* Contact Info */}
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-muted-foreground">Contact: </span>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-sm text-primary hover:text-primary/80"
                    onClick={() => (window.location.href = `mailto:${config.contactEmail}`)}
                    data-editable-href="contactEmail"
                    data-href={`mailto:${config.contactEmail}`}
                  >
                    <span data-editable="contactEmail">{config.contactEmail}</span>
                  </Button>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Support: </span>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-sm text-primary hover:text-primary/80"
                    onClick={() => (window.location.href = `mailto:${config.supportEmail}`)}
                    data-editable-href="supportEmail"
                    data-href={`mailto:${config.supportEmail}`}
                  >
                    <span data-editable="supportEmail">{config.supportEmail}</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="link"
                      className="p-0 h-auto text-sm text-muted-foreground hover:text-foreground transition-colors"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="link"
                      className="p-0 h-auto text-sm text-muted-foreground hover:text-foreground transition-colors"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-sm text-muted-foreground">
              © <span data-editable="copyrightYear">{config.copyrightYear}</span>{' '}
              <span data-editable="companyName">{config.companyName}</span>.{' '}
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">Follow us:</span>
              <div className="flex gap-3">
                {config.socialLinks.map((social, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                    onClick={() => handleLinkClick(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    aria-label={`Follow us on ${social.platform}`}
                  >
                    {renderIcon(social.icon)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
