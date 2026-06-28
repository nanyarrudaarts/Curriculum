import asyncio
import logging
from abc import ABC, abstractmethod
from typing import Optional
from playwright.async_api import async_playwright, Browser, BrowserContext, Page
from playwright_stealth import stealth_async

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("BaseScraper")

class BaseScraper(ABC):
    def __init__(self, headless: bool = True):
        self.headless = headless
        self.playwright = None
        self.browser: Optional[Browser] = None
        self.context: Optional[BrowserContext] = None
        self.page: Optional[Page] = None

    async def start(self):
        """Starts Playwright, launches the browser, and applies stealth settings."""
        logger.info("Starting browser...")
        self.playwright = await async_playwright().start()
        
        # Launch browser with custom arguments
        self.browser = await self.playwright.chromium.launch(
            headless=self.headless,
            args=[
                "--disable-blink-features=AutomationControlled",
                "--no-sandbox",
                "--disable-dev-shm-usage"
            ]
        )
        
        # Configure context with human-like properties
        self.context = await self.browser.new_context(
            viewport={"width": 1280, "height": 800},
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
            locale="pt-BR",
            timezone_id="America/Sao_Paulo"
        )
        
        self.page = await self.context.new_page()
        
        # Apply stealth scripts to bypass bot detection
        await stealth_async(self.page)
        logger.info("Browser started successfully with stealth settings.")

    async def stop(self):
        """Closes the page, context, and browser cleanly."""
        logger.info("Stopping browser...")
        if self.page:
            await self.page.close()
        if self.context:
            await self.context.close()
        if self.browser:
            await self.browser.close()
        if self.playwright:
            await self.playwright.stop()
        logger.info("Browser stopped.")

    async def take_screenshot(self, path: str):
        """Helper to capture page screenshot for debugging or verification."""
        if self.page:
            await self.page.screenshot(path=path)
            logger.info(f"Screenshot saved to {path}")

    @abstractmethod
    async def run(self, *args, **kwargs):
        """To be implemented by specific scrapers (e.g. LinkedIn, Gupy)."""
        pass
