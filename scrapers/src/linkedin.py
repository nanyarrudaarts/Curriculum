import asyncio
import logging
from scrapers.src.base import BaseScraper

logger = logging.getLogger("LinkedInScraper")

class LinkedInScraper(BaseScraper):
    def __init__(self, headless: bool = True):
        super().__init__(headless=headless)

    async def login(self, email: str, password: str) -> bool:
        """
        Navigates to LinkedIn login page and performs authentication.
        """
        logger.info("Navigating to LinkedIn login page...")
        await self.page.goto("https://www.linkedin.com/login")
        
        # Fill credentials
        logger.info("Filling credentials...")
        await self.page.fill("#username", email)
        await self.page.fill("#password", password)
        
        # Click login button
        logger.info("Submitting login form...")
        await self.page.click("button[type='submit']")
        
        # Wait to verify authentication success
        await self.page.wait_for_timeout(5000)
        
        # Check if login was successful by looking at URL or feed element
        current_url = self.page.url
        if "feed" in current_url or "checkpoint" in current_url:
            logger.info("Login successful or checkpoint reached.")
            return True
        
        logger.warning("Failed to verify successful login.")
        return False

    async def search_jobs(self, keywords: str, location: str):
        """
        Searches for jobs based on keywords and location.
        """
        logger.info(f"Searching for jobs: '{keywords}' in '{location}'...")
        search_url = f"https://www.linkedin.com/jobs/search/?keywords={keywords}&location={location}"
        await self.page.goto(search_url)
        await self.page.wait_for_load_state("networkidle")
        
        # Basic parsing example (extracting job titles)
        job_cards = await self.page.query_selector_all(".job-card-container")
        logger.info(f"Found {len(job_cards)} job cards on the first page.")
        
        results = []
        for card in job_cards[:5]:  # Get first 5 jobs as a sample
            title_elem = await card.query_selector(".job-card-list__title")
            company_elem = await card.query_selector(".job-card-container__company-name")
            
            if title_elem and company_elem:
                title = await title_elem.inner_text()
                company = await company_elem.inner_text()
                results.append({"title": title.strip(), "company": company.strip()})
                
        return results

    async def run(self, email: str = "", password: str = "", keywords: str = "Developer", location: str = "Brazil"):
        """Main execution flow for the LinkedIn scraper."""
        await self.start()
        try:
            if email and password:
                logged_in = await self.login(email, password)
                if not logged_in:
                    logger.warning("Proceeding without login (limited access)...")
            
            jobs = await self.search_jobs(keywords, location)
            logger.info(f"Scrape results: {jobs}")
        finally:
            await self.stop()

if __name__ == "__main__":
    # To run this script locally:
    # python -m scrapers.src.linkedin
    scraper = LinkedInScraper(headless=False)
    asyncio.run(scraper.run(keywords="Python Backend", location="Brasil"))
