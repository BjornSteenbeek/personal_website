type Directives = Record<string, string[]>;

const productionDirectives: Directives = {
	"default-src": ["'self'"],
	"script-src": ["'self'", "'unsafe-inline'"],
	"style-src": ["'self'", "'unsafe-inline'"],
	"img-src": ["'self'", "blob:", "data:"],
	"font-src": ["'self'"],
	"connect-src": ["'self'"],
	"object-src": ["'none'"],
	"base-uri": ["'self'"],
	"form-action": ["'self'"],
	"frame-ancestors": ["'none'"],
	"upgrade-insecure-requests": [],
};

function developmentDirectives(): Directives {
	const { "upgrade-insecure-requests": _, ...directives } =
		productionDirectives;
	return {
		...directives,
		"script-src": [...productionDirectives["script-src"], "'unsafe-eval'"],
	};
}

function formatDirectives(directives: Directives): string {
	return Object.entries(directives)
		.map(([name, sources]) => [name, ...sources].join(" "))
		.join("; ");
}

export function buildContentSecurityPolicy(isDevelopment: boolean): string {
	if (isDevelopment) {
		return formatDirectives(developmentDirectives());
	}
	return formatDirectives(productionDirectives);
}
